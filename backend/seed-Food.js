
require('dotenv').config();

const mongoose = require('mongoose');
const Food = require('./models/models-Food');

const foods = [
    {
        name: 'Classic Smash Burger',
        category: 'Burgers',
        price: 850,
        description: 'Juicy beef patty, cheddar, lettuce and house sauce.',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
        badge: 'Popular'
    },
    {
        name: 'Crispy Zinger',
        category: 'Chicken',
        price: 720,
        description: 'Crispy chicken fillet with fresh lettuce and mayo.',
        image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85',
        badge: 'Bestseller'
    },
    {
        name: 'Pepperoni Pizza',
        category: 'Pizza',
        price: 1450,
        description: 'Classic pepperoni, mozzarella and rich tomato sauce.',
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=85',
        badge: 'Hot'
    },
    {
        name: 'Loaded Fries',
        category: 'Sides',
        price: 520,
        description: 'Golden fries loaded with cheese and spicy sauce.',
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85'
    },
    {
        name: 'Grilled Chicken Wrap',
        category: 'Chicken',
        price: 690,
        description: 'Grilled chicken, crunchy veggies and creamy dressing.',
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=85'
    },
    {
        name: 'BBQ Chicken Pizza',
        category: 'Pizza',
        price: 1390,
        description: 'BBQ chicken, onions, mozzarella and smoky sauce.',
        image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=900&q=85'
    },
    {
        name: 'Chocolate Shake',
        category: 'Drinks',
        price: 450,
        description: 'Rich, chilled chocolate milkshake.',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85'
    },
    {
        name: 'Chicken Wings',
        category: 'Chicken',
        price: 780,
        description: 'Tender wings tossed in our signature spicy glaze.',
        image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=85',
        badge: 'Spicy'
    },
    {
        name: 'Fresh Lemonade',
        category: 'Drinks',
        price: 300,
        description: 'Fresh lemon, mint and a little sweetness.',
        image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=900&q=85'
    }
];

const seedFoods = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await Food.deleteMany({});
        await Food.insertMany(foods);

        console.log('9 food items inserted successfully!');
    } catch (error) {
        console.error('Seed Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedFoods();
