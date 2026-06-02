const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db'); // Updated line
require('dotenv').config();

const app = express();
connectDB(); // Starts SQLite dynamically

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server actively initialized on port ${PORT}`));