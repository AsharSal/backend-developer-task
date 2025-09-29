const fs = require('fs').promises;
const path = require('path');
const { sequelize } = require('../config/database');
const Listing = require('../models/sequelize/Listing');
const { Agent, MongoListing, View } = require('../models/mongoose/schemas');
const { connectMongoDB } = require('../config/mongoose');
require('dotenv').config();

class DatabaseSetup {

  async setupMySQL() {
    
    try {
      // Test connection
      await sequelize.authenticate();
      console.log('Sequelize MySQL connection established');
      
      // Sync models (create tables)
      await sequelize.sync({ force: true }); // Use force: true to recreate tables
      console.log('Sequelize models synchronized');
      
      // Insert sample data
      const sampleListings = [
        {
          title: 'Modern Apartment',
          city: 'new york',
          price: 250000.00,
          bedrooms: 2,
          agent_id: 101
        },
        {
          title: 'Cozy Suburban Home',
          city: 'chicago',
          price: 320000.00,
          bedrooms: 3,
          agent_id: 102
        },
        {
          title: 'Luxury Condo',
          city: 'new york',
          price: 450000.00,
          bedrooms: 4,
          agent_id: 103
        },
        {
          title: 'Downtown Loft',
          city: 'miami',
          price: 375000.00,
          bedrooms: 2,
          agent_id: 101
        },
        {
          title: 'Family House',
          city: 'los angeles',
          price: 280000.00,
          bedrooms: 4,
          agent_id: 102
        }
      ];
      
      await Listing.bulkCreate(sampleListings);
      console.log(`Inserted ${sampleListings.length} sample listings`);
      
      console.log('MySQL database setup completed');
    } catch (error) {
      console.error('MySQL setup failed:', error.message);
      throw error;
    }
  }

  async setupMongoDB() {
    console.log('🔧 Setting up MongoDB database with Mongoose...');
    
    try {
      // Connect to MongoDB via Mongoose
      await connectMongoDB();
      
      // Load and insert agents
      const agentsPath = path.join(__dirname, '../../../data/agents.json');
      const agentsData = JSON.parse(await fs.readFile(agentsPath, 'utf-8'));
      await Agent.deleteMany({});
      await Agent.insertMany(agentsData);
      console.log(`Inserted ${agentsData.length} agents into MongoDB`);
      
      // Load and insert listings
      const listingsPath = path.join(__dirname, '../../../data/listings.json');
      const listingsData = JSON.parse(await fs.readFile(listingsPath, 'utf-8'));
      await MongoListing.deleteMany({});
      await MongoListing.insertMany(listingsData);
      console.log(`Inserted ${listingsData.length} listings into MongoDB`);
      
      // Load and insert views
      const viewsPath = path.join(__dirname, '../../../data/views.json');
      const viewsData = JSON.parse(await fs.readFile(viewsPath, 'utf-8'));
      await View.deleteMany({});
      await View.insertMany(viewsData);
      console.log(`Inserted ${viewsData.length} view records into MongoDB`);
      
      console.log('MongoDB database setup completed');
    } catch (error) {
      console.error(' MongoDB setup failed:', error.message);
      throw error;
    }
  }

  async run() {
    console.log(' Starting database setup...');
    
    try {
      await this.setupMySQL();
      await this.setupMongoDB();
      console.log(' Database setup completed successfully!');
    } catch (error) {
      console.error('Database setup failed:', error.message);
      process.exit(1);
    }
  }
}

// Run setup if called directly
if (require.main === module) {
  const setup = new DatabaseSetup();
  setup.run();
}

module.exports = DatabaseSetup;