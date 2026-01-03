const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const verify = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const count = await Product.countDocuments();
        console.log(`--- VERIFICATION RESULT ---`);
        console.log(`Product Count: ${count}`);
        if (count > 0) {
            const sample = await Product.findOne();
            console.log(`Sample Product: ${sample.name}`);
        }
        process.exit(0);
    } catch (err) {
        console.error('Verification failed:', err);
        process.exit(1);
    }
};

verify();
