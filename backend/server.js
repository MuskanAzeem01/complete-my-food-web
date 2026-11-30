require('dotenv').config();
const foodRoutes = require('./routes/routes-Food');
const orderRoutes = require('./routes/routes-Order');

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/routes-Auth');
const adminRoutes = require('./routes/routes-Admin');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/foods', foodRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/auth', authRoutes);
app.get('/api/admin/test', (req, res) => {
    res.json({ message: 'Admin route is working!' });
});

app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
    res.send('Food App Backend is Running!');
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Server could not start:', error.message);
    }
};

startServer();
