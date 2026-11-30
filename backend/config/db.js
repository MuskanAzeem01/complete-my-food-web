const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log('MongoDB Connected Successfully');
    } catch (error) {
        console.error('MongoDB Error:', error.message);
        throw error;
    }
};

module.exports = connectDB;