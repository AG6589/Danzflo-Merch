const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await Product.deleteMany();

        const createdUsers = await User.insertMany([
            { name: 'Admin User', email: 'admin@example.com', password: 'password', role: 'admin' },
            { name: 'John Doe', email: 'john@example.com', password: 'password', role: 'user' }
        ]);

        const adminUser = createdUsers[0]._id;

        const sampleProducts = [
            {
                title: 'Danzflo T-Shirt',
                image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
                description: 'Awesome T-Shirt from Danzflo Merch.',
                category: 'Clothing',
                price: 29.99,
                stock: 10
            },
            {
                title: 'Danzflo Hoodie',
                image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
                description: 'Warm and cozy hoodie.',
                category: 'Clothing',
                price: 59.99,
                stock: 5
            },
            {
                title: 'Danzflo Cap',
                image: '/images/products/cap.png',
                description: 'Premium Danzflo baseball cap with minimalist logo.',
                category: 'Accessories',
                price: 19.99,
                stock: 15
            },
            {
                title: 'Danzflo Digital Watch',
                image: '/images/products/watch.png',
                description: 'Modern minimalist digital watch with cyberpunk aesthetic.',
                category: 'Gadgets',
                price: 79.99,
                stock: 8
            },
            {
                title: 'Danzflo Tote Bag',
                image: '/images/products/tote_bag.png',
                description: 'Stylish and eco-friendly canvas tote bag.',
                category: 'Accessories',
                price: 24.99,
                stock: 12
            },
            {
                title: "Classic Cotton T-Shirt",
                description: "Comfortable cotton t-shirt for everyday wear",
                price: 19.99,
                category: "Clothing",
                image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80",
                stock: 100
            },
            {
                title: "Men's Denim Jacket",
                description: "Stylish blue denim jacket",
                price: 89.99,
                category: "Clothing",
                image: "/images/products/denim_jacket.png",
                stock: 50
            },
            {
                title: "Women's Hoodie",
                description: "Warm and comfortable hoodie for winter",
                price: 49.99,
                category: "Clothing",
                image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
                stock: 80
            },
            {
                title: "Leather Wallet",
                description: "Premium leather wallet with multiple card slots",
                price: 29.99,
                category: "Accessories",
                image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
                stock: 120
            },
            {
                title: 'Stylish Sunglasses',
                description: 'UV protection sunglasses for men and women',
                price: 15.99,
                category: 'Accessories',
                image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
                stock: 60
            },
            {
                title: "Smart Watch",
                description: "Fitness tracking smartwatch with heart rate monitor",
                price: 199.99,
                category: "Gadgets",
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
                stock: 40
            },
            {
                title: "Wireless Earbuds",
                description: "Bluetooth wireless earbuds with noise cancellation",
                price: 129.99,
                category: "Gadgets",
                image: "/images/products/earbuds.png",
                stock: 70
            },
            {
                title: 'Portable Power Bank',
                description: '10000mAh fast charging power bank',
                price: 39.99,
                category: 'Gadgets',
                image: 'https://images.unsplash.com/photo-1625772299849-5567784f183c?auto=format&fit=crop&w=800&q=80',
                stock: 90
            },
            {
                title: "Casual White T-Shirt",
                description: "Soft cotton white t-shirt for everyday comfort",
                price: 14.99,
                category: "Clothing",
                image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
                stock: 120
            },
            {
                title: "Black Graphic T-Shirt",
                description: "Trendy graphic printed t-shirt",
                price: 19.99,
                category: "Clothing",
                image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
                stock: 80
            },
            {
                title: "Men's Slim Fit Jeans",
                description: "Stylish slim fit blue jeans",
                price: 59.99,
                category: "Clothing",
                image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
                stock: 60
            },
            {
                title: "Women's Summer Dress",
                description: "Lightweight floral summer dress",
                price: 45.99,
                category: "Clothing",
                image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
                stock: 45
            },
            {
                title: "Winter Hoodie",
                description: "Warm fleece hoodie with front pocket",
                price: 49.99,
                category: "Clothing",
                image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
                stock: 75
            },
            {
                title: "Sports Cap",
                description: "Adjustable sports cap for outdoor activities",
                price: 12.99,
                category: "Accessories",
                image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
                stock: 150
            },
            {
                title: 'Leather Belt',
                description: 'Premium leather belt for men',
                price: 24.99,
                category: 'Accessories',
                image: 'https://images.unsplash.com/photo-1554992451-846101967204?auto=format&fit=crop&w=800&q=80',
                stock: 100
            },
            {
                title: "Classic Wrist Watch",
                description: "Elegant analog wrist watch",
                price: 129.99,
                category: "Accessories",
                image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
                stock: 55
            },
            {
                title: "Fashion Sunglasses",
                description: "Stylish sunglasses with UV protection",
                price: 29.99,
                category: "Accessories",
                image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=800&q=80",
                stock: 90
            },
            {
                title: "Travel Backpack",
                description: "Durable backpack with multiple compartments",
                price: 79.99,
                category: "Accessories",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
                stock: 70
            },
            {
                title: "Bluetooth Headphones",
                description: "Over-ear wireless headphones with deep bass",
                price: 149.99,
                category: "Gadgets",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
                stock: 40
            },
            {
                title: "Smart Fitness Band",
                description: "Track steps, heart rate, and sleep",
                price: 49.99,
                category: "Gadgets",
                image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=800&q=80",
                stock: 65
            },
            {
                title: 'Portable Bluetooth Speaker',
                description: 'Compact speaker with powerful sound',
                price: 59.99,
                category: 'Gadgets',
                image: 'https://images.unsplash.com/photo-1545455503791-7dcd46830701?auto=format&fit=crop&w=800&q=80',
                stock: 50
            },
            {
                title: 'USB-C Fast Charger',
                description: '30W fast charging adapter',
                price: 19.99,
                category: 'Gadgets',
                image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=80',
                stock: 110
            },
            {
                title: "Gaming Mouse",
                description: "RGB gaming mouse with high precision sensor",
                price: 49.99,
                category: "Gadgets",
                image: "/images/products/gaming_mouse.png",
                stock: 80
            },
            {
                title: "Wireless Keyboard",
                description: "Slim wireless keyboard for office use",
                price: 69.99,
                category: "Gadgets",
                image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
                stock: 70
            },
            {
                title: "Laptop Stand",
                description: "Adjustable aluminum laptop stand",
                price: 34.99,
                category: "Gadgets",
                image: "https://images.unsplash.com/photo-1616353075d58-944aa043226a?auto=format&fit=crop&w=800&q=80",
                stock: 60
            },
            {
                title: "Minimalist Wallet",
                description: "Slim RFID blocking wallet",
                price: 19.99,
                category: "Accessories",
                image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
                stock: 100
            },
            {
                title: "Running Shoes",
                description: "Comfortable lightweight running shoes",
                price: 89.99,
                category: "Clothing",
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
                stock: 55
            },
            {
                title: "Beanie Winter Cap",
                description: "Warm knitted winter beanie",
                price: 14.99,
                category: "Accessories",
                image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=800&q=80",
                stock: 95
            }
        ];

        await Product.insertMany(sampleProducts);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
