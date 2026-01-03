const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const fixRoles = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Update all users without a role to 'user'
        const result1 = await User.updateMany(
            { role: { $exists: false } },
            { $set: { role: 'user' } }
        );
        console.log(`Updated ${result1.modifiedCount} users to 'user' role`);

        // Force admin@foodexpress.com to be admin
        const result2 = await User.updateOne(
            { email: 'admin@foodexpress.com' },
            { $set: { role: 'admin' } }
        );
        if (result2.matchedCount > 0) {
            console.log('✅ Updated admin@foodexpress.com to admin role');
        } else {
            console.log('ℹ️ Admin user not found. You may need to register first.');
        }

        process.exit(0);
    } catch (error) {
        console.error('❌ Error fixing roles:', error.message);
        process.exit(1);
    }
};

fixRoles();
