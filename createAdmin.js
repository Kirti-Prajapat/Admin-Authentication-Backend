const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Admin = require("./Model/adminModel");

const createAdmin = async () => {
    try {

        await mongoose.connect("mongodb+srv://admin-authentication:1234@cluster0.m3rxh04.mongodb.net/admin-authentication?appName=Cluster0");

        const existingAdmin = await Admin.findOne({ email: "admin@gmail.com" });


        if (existingAdmin) {
            console.log("Admin already exists");
            process.exit(0);
        }

        // hash password
        const hashedPassword = await bcrypt.hash("admin123", 10);

        // Create admin
        await Admin.create({
            email: "admin@gmail.com",
            password: hashedPassword,
        });
        console.log("Admin created successfully");
        process.exit(0);
    } catch (error) {
        console.error("Error creating admin:", error);
        process.exit(1);
    }
};

createAdmin();