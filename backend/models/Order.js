const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Order = sequelize.define('Order', {
  userId: { type: DataTypes.INTEGER, allowNull: false },
  items: { 
    type: DataTypes.TEXT, 
    allowNull: false,
    // SQLite doesn't have an Array type, so we store the cart array as a JSON string
    get() { return JSON.parse(this.getDataValue('items')); },
    set(val) { this.setDataValue('items', JSON.stringify(val)); }
  },
  total: { type: DataTypes.FLOAT, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: 'Pending' }
});

module.exports = Order;