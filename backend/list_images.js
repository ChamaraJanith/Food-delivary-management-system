const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const list = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const products = await Product.find({}, 'name image');
        console.log('PRODUCTS_START');
        products.forEach(p => {
            console.log(`NAME:${p.name} | IMAGE:${p.image}`);
        });
        console.log('PRODUCTS_END');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

list();
