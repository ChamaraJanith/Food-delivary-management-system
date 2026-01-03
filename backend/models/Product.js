const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    originalPrice: {
        type: Number,
        required: false
    },
    category: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: false,
        default: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'
    },
    rating: {
        type: Number,
        default: 4.5
    },
    reviews: {
        type: Number,
        default: 0
    },
    prepTime: {
        type: Number,
        default: 20
    },
    calories: {
        type: Number
    },
    tags: [String],
    spiceLevel: {
        type: Number,
        default: 0
    },
    isVegan: {
        type: Boolean,
        default: false
    },
    isVegetarian: {
        type: Boolean,
        default: false
    },
    isAvailable: {
        type: Boolean,
        default: true
    },
    ingredients: [String]
}, {
    timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
