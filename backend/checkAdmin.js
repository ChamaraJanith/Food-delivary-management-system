const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const checkAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const user = await User.findOne({ email: 'admin@foodexpress.com' });
        if (user) {
            console.log('User found:', user.email);
            console.log('Role:', user.role);
            console.log('IsAdmin (Virtual):', user.isAdmin);
        } else {
            console.log('Admin user not found');
        }
        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

checkAdmin();
