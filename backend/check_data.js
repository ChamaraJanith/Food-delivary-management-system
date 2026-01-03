const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const checkData = async () => {
    try {
        console.log("Connecting to DB...");
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected.");
        const count = await Product.countDocuments();
        console.log(`Product Count: ${count}`);
        if (count > 0) {
            const products = await Product.find().limit(2);
            console.log("Sample products:", JSON.stringify(products, null, 2));
        }
        process.exit();
    } catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
};

checkData();
