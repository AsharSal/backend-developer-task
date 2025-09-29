const { Sequelize } = require('sequelize');
require('dotenv').config();

// Sequelize connection
const sequelize = new Sequelize(
  process.env.MYSQL_DATABASE || 'real_estate_db',
  process.env.MYSQL_USERNAME || 'root', 
  process.env.MYSQL_PASSWORD || '',
  {
    host: process.env.MYSQL_HOST || 'localhost',
    port: process.env.MYSQL_PORT || 3306,
    dialect: 'mysql',
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    logging: console.log // Enable SQL query logging
  }
);

module.exports = { sequelize };