const { Sequelize } = require('sequelize');
const path = require('path');

// Initialize Sequelize to point to a local SQLite file
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../database.sqlite'),
  logging: false // Keeps your terminal logs clean
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    // sync() looks at your models and automatically creates the SQL tables if they don't exist
    await sequelize.sync({ alter: true }); 
    console.log('✅ Success! Local SQLite Database connected and synced.');
  } catch (error) {
    console.error('❌ SQLite Connection Failure:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };