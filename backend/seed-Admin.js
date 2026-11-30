
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/models-User');

const createAdmins = async () => {
    try {
        await connectDB();

        // Apna actual MyFoodApp Gmail yahan likhna
        const myEmail = 'myfoodapp806@gmail.com';

        const myAccount = await User.findOne({
            email: myEmail.trim().toLowerCase()
        });

        if (!myAccount) {
            console.log('MyFoodApp account not found!');
            return;
        }

        myAccount.role = 'admin';
        await myAccount.save();

        console.log('MyFoodApp account is now Admin!');
    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await mongoose.connection.close();
    }
};

createAdmins();
