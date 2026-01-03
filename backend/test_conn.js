const mongoose = require('mongoose');
require('dotenv').config();

console.log('Attempting to connect to:', process.env.MONGODB_URI);

mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000 // 5 seconds timeout
})
    .then(() => {
        console.log('✅ CONNECTED TO MONGODB');
        process.exit(0);
    })
    .catch(err => {
        console.error('❌ CONNECTION FAILED:', err.message);
        process.exit(1);
    });
