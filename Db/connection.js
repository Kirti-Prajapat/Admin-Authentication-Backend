const mongoose = require("mongoose");

const db = "mongodb+srv://admin-authentication:1234@cluster0.m3rxh04.mongodb.net/admin-authentication?appName=Cluster0"

mongoose.connect(db, {
})
    .then(() => console.log('MongoDB connection Start'))
    .catch((error) => {
        console.log('Connection error:', error.message);
    });