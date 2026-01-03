const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const products = [
    {
        name: "Classic Pepperoni Pizza",
        description: "Freshly baked pizza topped with spicy pepperoni and mozzarella cheese.",
        price: 15.99,
        category: "pizza",
        rating: 4.7,
        reviews: 210,
        prepTime: 20,
        calories: 890,
        tags: ["popular"],
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
        spiceLevel: 1,
        isVegan: false,
        isVegetarian: false
    },
    {
        name: "Monster Beef Burger",
        description: "Triple beef patty with cheddar cheese, fried egg, and caramelized onions.",
        price: 19.99,
        category: "burger",
        rating: 5.0,
        reviews: 145,
        prepTime: 25,
        calories: 1200,
        tags: ["heavy", "popular"],
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
        spiceLevel: 1,
        isVegan: false,
        isVegetarian: false
    },
    {
        name: "Salmon Sashimi Deluxe",
        description: "Fresh Atlantic salmon slices served with seaweed and wasabi.",
        price: 18.99,
        category: "sushi",
        rating: 4.9,
        reviews: 120,
        prepTime: 12,
        calories: 450,
        tags: ["healthy", "popular"],
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80",
        spiceLevel: 0,
        isVegan: false,
        isVegetarian: false
    },
    {
        name: "Truffle Mushroom Pizza",
        description: "Gourmet pizza with black truffle oil and wild forest mushrooms.",
        price: 18.99,
        originalPrice: 24.99,
        category: "pizza",
        rating: 4.8,
        reviews: 320,
        prepTime: 22,
        calories: 820,
        tags: ["vegetarian", "popular", "discount"],
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
        spiceLevel: 0,
        isVegan: false,
        isVegetarian: true
    },
    {
        name: "Double Cheese Burger",
        description: "Classic double beef with melted cheddar, pickles, and house sauce.",
        price: 14.99,
        category: "burger",
        rating: 4.9,
        reviews: 189,
        prepTime: 15,
        calories: 980,
        tags: ["popular"],
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80",
        spiceLevel: 1,
        isVegan: false,
        isVegetarian: false
    },
    {
        name: "Dragon Sushi Roll",
        description: "Shrimp tempura and cucumber topped with thin avocado slices.",
        price: 16.50,
        category: "sushi",
        rating: 4.8,
        reviews: 156,
        prepTime: 20,
        calories: 520,
        tags: ["spicy"],
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80",
        spiceLevel: 2,
        isVegan: false,
        isVegetarian: false
    },
    {
        name: "Fettuccine Carbonara",
        description: "Traditional Italian pasta with pancetta, egg yolk, and pecorino cheese.",
        price: 16.99,
        category: "pasta",
        rating: 4.8,
        reviews: 245,
        prepTime: 18,
        calories: 850,
        tags: ["popular"],
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&q=80",
        spiceLevel: 0,
        isVegan: false,
        isVegetarian: false
    },
    {
        name: "Quinoa Power Salad",
        description: "Healthy bowl with quinoa, avocado, kale, and lemon tahini dressing.",
        price: 12.99,
        category: "salad",
        rating: 4.9,
        reviews: 98,
        prepTime: 10,
        calories: 410,
        tags: ["vegan", "healthy"],
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
        spiceLevel: 0,
        isVegan: true,
        isVegetarian: true
    },
    {
        name: "Molten Lava Cake",
        description: "Hot chocolate cake with a creamy center and vanilla ice cream side.",
        price: 8.99,
        category: "dessert",
        rating: 4.9,
        reviews: 410,
        prepTime: 15,
        calories: 650,
        tags: ["popular"],
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=80",
        spiceLevel: 0,
        isVegan: false,
        isVegetarian: true
    },
    {
        name: "Strawberry Mojito",
        description: "Refreshing mix of fresh berries, mint, lime, and sparkling soda.",
        price: 6.99,
        category: "drinks",
        rating: 4.6,
        reviews: 112,
        prepTime: 5,
        calories: 180,
        tags: ["cool", "popular"],
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&q=80",
        spiceLevel: 0,
        isVegan: true,
        isVegetarian: true
    }
];

const seedProducts = async () => {
    try {
        console.log('--- CLEANING DB ---');
        await mongoose.connect(process.env.MONGODB_URI);
        
        // Use a more aggressive delete
        const deleteRes = await Product.deleteMany({});
        console.log(`🗑️ Deleted ${deleteRes.deletedCount} items.`);

        console.log('--- SEEDING NEW DATA ---');
        const inserted = await Product.insertMany(products);
        console.log(`🚀 Successfully inserted ${inserted.length} items.`);

        console.log('--- VERIFYING ---');
        const finalCount = await Product.countDocuments();
        console.log(`Final Count in DB: ${finalCount}`);

        process.exit(0);
    } catch (error) {
        console.error('❌ SEED ERROR:', error);
        process.exit(1);
    }
};

seedProducts();
