import mongoose from 'mongoose';
import { ProductModel } from './src/models';
import { generateId } from './src/utils';
import dotenv from 'dotenv';

dotenv.config();

const sampleProducts = [
    {
        name: "Classic White Tee",
        description: "A timeless classic. 100% organic cotton, perfect for everyday wear.",
        price: 29.99,
        category: "Men",
        sizes: ["S", "M", "L", "XL"],
        imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 100
    },
    {
        name: "Slim Fit Denim Jeans",
        description: "Dark wash denim with a modern slim fit. Stretchy and comfortable.",
        price: 59.99,
        category: "Men",
        sizes: ["30", "32", "34", "36"],
        imageUrl: "https://images.unsplash.com/photo-1542272617-08f086302542?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 50
    },
    {
        name: "Leather Biker Jacket",
        description: "Genuine leather jacket with asymmetrical zip and quilted details.",
        price: 199.99,
        category: "Men",
        sizes: ["M", "L", "XL"],
        imageUrl: "https://images.unsplash.com/photo-1551028919-ac7bcb57458b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 20
    },
    {
        name: "Floral Summer Dress",
        description: "Lightweight and breezy dress with a beautiful floral print.",
        price: 49.99,
        category: "Women",
        sizes: ["XS", "S", "M", "L"],
        imageUrl: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 60
    },
    {
        name: "High-Waisted Yoga Leggings",
        description: "Buttery soft leggings perfect for yoga or lounging.",
        price: 39.99,
        category: "Women",
        sizes: ["XS", "S", "M", "L", "XL"],
        imageUrl: "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 80
    },
    {
        name: "Oversized Hoodie",
        description: "Super cozy oversized hoodie in a neutral beige tone.",
        price: 45.00,
        category: "Unisex",
        sizes: ["S", "M", "L", "XL"],
        imageUrl: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 40
    },
    {
        name: "Canvas Sneakers",
        description: "Classic low-top canvas sneakers in white.",
        price: 35.00,
        category: "Footwear",
        sizes: ["7", "8", "9", "10", "11"],
        imageUrl: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 100
    },
    {
        name: "Running Shoes",
        description: "High-performance running shoes with cushioned soles.",
        price: 89.99,
        category: "Footwear",
        sizes: ["7", "8", "9", "10", "11", "12"],
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 30
    },
    {
        name: "Aviator Sunglasses",
        description: "Classic gold-rimmed aviator sunglasses with UV protection.",
        price: 19.99,
        category: "Accessories",
        sizes: ["One Size"],
        imageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 150
    },
    {
        name: "Leather Tote Bag",
        description: "Spacious leather tote bag, perfect for work or travel.",
        price: 129.99,
        category: "Accessories",
        sizes: ["One Size"],
        imageUrl: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 25
    },
    {
        name: "Minimalist Watch",
        description: "Sleek and simple watch with a black leather strap.",
        price: 79.99,
        category: "Accessories",
        sizes: ["One Size"],
        imageUrl: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 45
    },
    {
        name: "Striped Polo Shirt",
        description: "Classic polo shirt with navy and white stripes.",
        price: 34.99,
        category: "Men",
        sizes: ["M", "L", "XL"],
        imageUrl: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 60
    },
    {
        name: "Chino Shorts",
        description: "Comfortable cotton chino shorts in khaki.",
        price: 29.99,
        category: "Men",
        sizes: ["30", "32", "34", "36"],
        imageUrl: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 70
    },
    {
        name: "Silk Blouse",
        description: "Elegant silk blouse in a soft blush pink.",
        price: 89.99,
        category: "Women",
        sizes: ["XS", "S", "M", "L"],
        imageUrl: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 35
    },
    {
        name: "Pleated Midi Skirt",
        description: "Flowy pleated midi skirt in emerald green.",
        price: 54.99,
        category: "Women",
        sizes: ["S", "M", "L"],
        imageUrl: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 40
    },
    {
        name: "Denim Jacket",
        description: "Vintage wash denim jacket, a wardrobe staple.",
        price: 69.99,
        category: "Unisex",
        sizes: ["S", "M", "L", "XL"],
        imageUrl: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 55
    },
    {
        name: "Beanie Hat",
        description: "Warm knit beanie in charcoal grey.",
        price: 14.99,
        category: "Accessories",
        sizes: ["One Size"],
        imageUrl: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 120
    },
    {
        name: "Ankle Boots",
        description: "Stylish black leather ankle boots with a low heel.",
        price: 109.99,
        category: "Footwear",
        sizes: ["6", "7", "8", "9"],
        imageUrl: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 25
    },
    {
        name: "Graphic T-Shirt",
        description: "Cotton t-shirt with a cool abstract graphic print.",
        price: 24.99,
        category: "Unisex",
        sizes: ["S", "M", "L", "XL"],
        imageUrl: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 90
    },
    {
        name: "Wool Scarf",
        description: "Soft wool blend scarf in a classic plaid pattern.",
        price: 29.99,
        category: "Accessories",
        sizes: ["One Size"],
        imageUrl: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        stock: 65
    }
];

const seedProducts = async () => {
    try {
        console.log('Connecting to:', process.env.MONGO_URL);
        await mongoose.connect(process.env.MONGO_URL || '');
        console.log('Connected to MongoDB successfully.');

        // Clear existing products (optional, but good for clean slate)
        // await ProductModel.deleteMany({}); 
        // console.log('Cleared existing products.');

        const productsWithIds = sampleProducts.map(p => ({
            ...p,
            id: generateId()
        }));

        await ProductModel.insertMany(productsWithIds);
        console.log(`Successfully seeded ${productsWithIds.length} products.`);

        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
};

seedProducts();
