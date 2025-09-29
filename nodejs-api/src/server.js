const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import routes
const listingsRoutes = require('./routes/listings');
const statsRoutes = require('./routes/stats');

// Import error handlers
const { errorHandler, notFoundHandler } = require('./utils/errorHandler');

class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 3000;
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  setupMiddleware() {
    // Enable CORS
    this.app.use(cors({
      origin: process.env.CORS_ORIGIN || '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      allowedHeaders: ['Content-Type', 'Authorization']
    }));

    // Parse JSON bodies
    this.app.use(express.json({ limit: '10mb' }));
    
    // Parse URL-encoded bodies
    this.app.use(express.urlencoded({ extended: true }));

    // Request logging middleware
    this.app.use((req, res, next) => {
      console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
      next();
    });
  }

  setupRoutes() {

    // API routes
    this.app.use('/api/listings', listingsRoutes);
    this.app.use('/api/stats', statsRoutes);

  }

  setupErrorHandling() {
    // 404 handler
    this.app.use(notFoundHandler);
    
    // Global error handler
    this.app.use(errorHandler);
  }

  async start() {
    try {
      // Initialize MongoDB connection via Mongoose
      const { connectMongoDB } = require('./config/mongoose');
      await connectMongoDB();
      
      this.app.listen(this.port, () => {
        console.log(`Server running on port ${this.port}`);
      });
    } catch (error) {
      console.error('Failed to start server:', error.message);
      process.exit(1);
    }
  }

  async shutdown() {
    console.log('🔄 Shutting down server...');
    // Close database connections if needed
    process.exit(0);
  }
}

// Handle graceful shutdown
const server = new Server();

process.on('SIGTERM', () => server.shutdown());
process.on('SIGINT', () => server.shutdown());

// Start server
if (require.main === module) {
  server.start();
}

module.exports = Server;