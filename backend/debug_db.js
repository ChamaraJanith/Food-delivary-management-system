const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const verify = async () => {
    try {
        console.log('START_CONNECT');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('CONNECTED');
        const count = await Product.countDocuments();
        console.log('COUNT:' + count);
        process.exit(0);
    } catch (err) {
        console.log('ERROR:' + err.message);
        process.exit(1);
    }
};

verify();
