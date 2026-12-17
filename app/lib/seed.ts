import bcrypt from "bcryptjs";
import { connectToDB } from "./db";
import { User } from "./models/User";
import { Product } from "./models/Product";

export async function ensureDemoUsers() {
    await connectToDB();

    // 1. Check or create Admin
    let adminUser = await User.findOne({ username: "admin" });
    if (!adminUser) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("password123", salt);

        adminUser = await User.create({
            username: "admin",
            email: "admin@vortex.dev",
            password: hashedPassword,
            isAdmin: true,
            isActive: true,
            phone: "+962 79 000 0000",
            address: "Amman, Jordan",
        });
        console.log("Demo Admin user created (admin / password123)");
    }

    // 2. Check or create Staff
    let staffUser = await User.findOne({ username: "staff" });
    if (!staffUser) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("password123", salt);

        staffUser = await User.create({
            username: "staff",
            email: "staff@vortex.dev",
            password: hashedPassword,
            isAdmin: false,
            isActive: true,
            phone: "+962 79 111 1111",
            address: "Amman, Jordan",
        });
        console.log("Demo Staff user created (staff / password123)");
    }

    // 3. Seed initial products if collection is empty
    const productsCount = await Product.countDocuments();
    if (productsCount === 0) {
        await Product.insertMany([
            {
                title: "MacBook Pro 16 M3 Max",
                desc: "Apple M3 Max chip with 16-core CPU, 40-core GPU, 48GB Unified Memory, and 1TB SSD storage.",
                price: 3000,
                stock: 10,
                cat: "laptops",
                color: "Space Black",
                size: "16-inch",
                createdBy: adminUser._id,
            },
            {
                title: "iPhone 16 Pro Max",
                desc: "Grade 5 titanium design, A18 Pro chip, 48MP Fusion camera system, and 256GB storage.",
                price: 1000,
                stock: 30,
                cat: "phones",
                color: "Desert Titanium",
                size: "256GB",
                createdBy: staffUser._id,
            },
            {
                title: "Sony WH-1000XM5 Wireless",
                desc: "Industry-leading noise canceling headphones with 30-hour battery life and crystal-clear hands-free calling.",
                price: 350,
                stock: 40,
                cat: "audio",
                color: "Midnight Blue",
                size: "Standard",
                createdBy: staffUser._id,
            },
            {
                title: "Dell XPS 15 OLED",
                desc: "13th Gen Intel Core i9, NVIDIA RTX 4070, 32GB DDR5, 3.5K OLED touch display.",
                price: 2500,
                stock: 10,
                cat: "laptops",
                color: "Platinum Silver",
                size: "15.6-inch",
                createdBy: adminUser._id,
            },
            {
                title: "Keychron Q1 Pro Mechanical Keyboard",
                desc: "Full aluminum QMK/VIA wireless custom mechanical keyboard with hot-swappable tactile switches.",
                price: 200,
                stock: 40,
                cat: "accessories",
                color: "Carbon Black",
                size: "75% Layout",
                createdBy: staffUser._id,
            },
            {
                title: "Samsung Galaxy S24 Ultra",
                desc: "Built-in S Pen, 200MP adaptive pixel sensor, Snapdragon 8 Gen 3, and titanium frame.",
                price: 1300,
                stock: 20,
                cat: "phones",
                color: "Titanium Gray",
                size: "512GB",
                createdBy: adminUser._id,
            },
        ]);
        console.log("Demo products seeded successfully.");
    }
}