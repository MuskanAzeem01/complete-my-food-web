require('dotenv').config();

const mongoose = require('mongoose');

async function testConnection() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connection successful!');
        await mongoose.disconnect();
    } catch (error) {
        console.log('Connection error:', error.message);
    }
}

testConnection();