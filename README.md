# Real Estate Listings API

A comprehensive real estate listings API built with **Node.js + MySQL + MongoDB + Laravel** implementing CRUD operations, advanced aggregations, and proper ORM patterns.

## 🏗️ Architecture Overview

- **Node.js API (Port 3001)** - Main API with Sequelize (MySQL) + Mongoose (MongoDB)
- **Laravel API (Port 8000)** - Mini-task endpoint with Eloquent ORM
- **MySQL Database** - Listings storage with price formatting and city handling
- **MongoDB Database** - Aggregated agent statistics and view tracking

---

## �� Setup Instructions

### Prerequisites
- **Node.js** 18+ 
- **MySQL** 8.0+
- **MongoDB** 5.0+
- **PHP** 8.1+ with Composer
- **Git**

### 1. Clone Repository
```bash
git clone <repository-url>
cd backend-task
```

### 2. Database Setup
Create MySQL database:
```sql
CREATE DATABASE real_estate_db;
CREATE USER 'newuser'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON real_estate_db.* TO 'newuser'@'localhost';
FLUSH PRIVILEGES;
```

Ensure MongoDB is running:
```bash
# Linux/Mac
sudo systemctl start mongod
# Or using Homebrew on Mac
brew services start mongodb-community
```

### 3. Node.js API Setup
```bash
cd nodejs-api
cp .env.example .env
# Edit .env with your database credentials
npm install
npm run setup-db  # Seeds both MySQL and MongoDB
npm start        # Starts on port 3001
```

### 4. Laravel API Setup  
```bash
cd ../laravel-api
cp .env.example .env
# Edit .env with same MySQL credentials
composer install
php artisan serve --port=8000  # Starts on port 8000
```

### 5. Environment Configuration (.env)
```env
# MySQL Configuration
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USERNAME=newuser
MYSQL_PASSWORD=password
MYSQL_DATABASE=real_estate_db

# MongoDB Configuration  
MONGODB_URI=mongodb://localhost:27017/real_estate_db

# Application
PORT=3001
NODE_ENV=development
```

---

## 📋 API Endpoints

### Node.js API (Port 3001)

#### **Part 1: MySQL CRUD Operations**
- `GET /api/listings` - Get all listings with filters
- `GET /api/listings/:id` - Get specific listing
- `POST /api/listings` - Create new listing
- `PUT /api/listings/:id` - Update listing
- `DELETE /api/listings/:id` - Delete listing

#### **Part 2: MongoDB Aggregation**
- `GET /api/stats/active-agents` - Get active agents statistics


### Laravel API (Port 8000)

#### **Part 3: Laravel Mini-Task**
- `GET /laravel/listings` - Get listings with source field

---

## 🔧 Technical Decisions & Architecture Choices

### **1. ORM Selection**
- **Sequelize for MySQL**: Chosen for robust validation, migrations, and TypeScript support
- **Mongoose for MongoDB**: Provides schema validation and aggregation pipeline support
- **Eliminated Joi validation**: Sequelize model validation replaced external validation

### **2. Database Design Decisions**
- **Price Formatting**: Stored as DECIMAL(12,2), formatted to 2 decimals via Sequelize getter
- **City Handling**: Stored lowercase, displayed capitalized using Sequelize setter/getter
- **MongoDB Structure**: Separate collections (agents, listings, views) for aggregation flexibility

### **3. Code Organization**
- **Clean Architecture**: Separated controllers, models, routes, and config
- **Error Handling**: Centralized error handling with consistent JSON responses
- **Database Abstraction**: Pure ORM usage, eliminated raw SQL/MongoDB queries

### **4. API Response Patterns**
```javascript
// Success Response
{
  "success": true,
  "message": "Operation completed",
  "data": [...],
  "count": 5
}

// Error Response  
{
  "error": true,
  "message": "Something went wrong"
}
```

### **5. Performance Considerations**
- **Indexed Fields**: city, price, agent_id for faster queries
- **Connection Pooling**: Configured for both MySQL and MongoDB
- **Aggregation Pipeline**: Optimized MongoDB queries for statistics

---

## 📈 API Examples

### **Create Listing (POST /api/listings)**
```json
{
  "title": "Modern Apartment",
  "city": "new york",
  "price": 450000.50,
  "bedrooms": 2,
  "agent_id": 101
}
```

**Response:**
```json
{
  "success": true,
  "message": "Listing created successfully",
  "data": {
    "id": 6,
    "title": "Modern Apartment", 
    "city": "New York",          // Capitalized in response
    "price": "450000.50",        // Formatted to 2 decimals
    "bedrooms": 2,
    "agent_id": 101,
    "created_at": "2025-09-29T...",
    "updated_at": "2025-09-29T..."
  }
}
```

### **Active Agents Stats (GET /api/stats/active-agents)**
```json
[
  {
    "agent": "Carol Lee",
    "listings": 1,     // Only listings > $300k
    "totalViews": 200  // Sum of views across listings
  },
  {
    "agent": "Alice Smith", 
    "listings": 0,     // No listings > $300k
    "totalViews": 0
  }
]
```

### **Laravel Endpoint (GET /laravel/listings)**
```json
[
  {
    "id": 1,
    "title": "Modern Apartment",
    "city": "New York",
    "price": "250000.00",
    "bedrooms": 2,
    "agent_id": 101,
    "source": "laravel"    // Added by Laravel
  }
]
```

---

## 🗂️ Project Structure

```
backend-task/
├── nodejs-api/                 # Main Node.js API
│   ├── src/
│   │   ├── config/            
│   │   │   ├── database.js     # Sequelize configuration
│   │   │   └── mongoose.js     # Mongoose configuration
│   │   ├── controllers/       
│   │   │   ├── ListingController.js   # CRUD operations
│   │   │   └── StatsController.js     # MongoDB aggregations
│   │   ├── models/
│   │   │   ├── sequelize/
│   │   │   │   └── Listing.js         # MySQL model
│   │   │   └── mongoose/
│   │   │       └── schemas.js         # MongoDB schemas
│   │   ├── routes/            
│   │   ├── scripts/
│   │   │   └── setup-database.js      # Database seeding
│   │   ├── utils/
│   │   └── server.js          # Express application
│   ├── package.json
│   └── .env
├── laravel-api/               # Laravel mini-task
│   ├── app/Http/Controllers/
│   │   └── LaravelListingController.php
│   ├── app/Models/Listing.php
│   ├── routes/web.php
│   └── .env
├── data/                      # Seed data
│   ├── agents.json
│   ├── listings.json
│   └── views.json
└── README.md
```

---

## 🚦 Testing the APIs

### **1. Run Database Setup**
```bash
cd nodejs-api
npm run setup-db
```

### **2. Start Services**
```bash
# Terminal 1: Node.js API
cd nodejs-api  
PORT=3001 node src/server.js

# Terminal 2: Laravel API
cd laravel-api
php artisan serve --port=8000
```

### **3. Test Endpoints**
```bash
# Get all listings
curl http://localhost:3001/api/listings

# Get active agents stats  
curl http://localhost:3001/api/stats/active-agents

# Laravel endpoint
curl http://localhost:8000/laravel/listings
```

---

## 🔄 What I Would Improve (Given More Time)

### **1. Testing & Quality (Priority: High)**
- **Integration Tests**: API endpoint testing with test database
- **API Documentation**: Swagger/OpenAPI documentation generation
- **Code Coverage**: Minimum 80% coverage requirement

### **2. Performance & Scalability (Priority: High)**
- **Caching Layer**: Redis for frequently accessed data
- **Database Optimization**: Query analysis and index optimization
- **API Rate Limiting**: Prevent abuse and ensure fair usage
- **Connection Pooling**: Fine-tune database connection limits

### **3. Security & Validation (Priority: Medium)**
- **Authentication**: JWT-based auth with role-based access
- **Input Sanitization**: Prevent SQL injection and XSS attacks  
- **API Versioning**: `/api/v1/` for backward compatibility
- **Environment Security**: Secure credential management


---

## 🛠️ Development Commands

```bash
# Node.js API
npm start                    # Start server
npm run dev                 # Start with nodemon  
npm run setup-db           # Initialize databases
npm test                   # Run tests (to be implemented)

# Laravel API
php artisan serve          # Start development server
php artisan migrate        # Run migrations (to be implemented)
composer test             # Run tests (to be implemented)
```

---

