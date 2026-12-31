const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = 8080; // Tera naya port!

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public")); 

// Docker network wala URL
const MONGO_URL = "mongodb://admin:qwerty@mongo:27017/?authSource=admin";
const client = new MongoClient(MONGO_URL);

// 1. Student Add karne wali API
app.post("/addUser", async (req, res) => {
    try {
        await client.connect();
        const db = client.db("mirza_ghalib_db"); // Naya Database
        const { username, email, password } = req.body;
        
        await db.collection('students').insertOne({ username, email, password });
        res.send("<h2 style='color: green; text-align: center; margin-top: 50px;'>🚀 BOOM! Student successfully registered! <a href='/'>Go Back</a></h2>");
    } catch (error) {
        res.send("<h2>❌ Error: " + error.message + "</h2>");
    }
});

// 2. Data dekhne wali API (Jo main miss kar gaya tha)
app.get("/getUsers", async (req, res) => {
    try {
        await client.connect();
        const db = client.db("mirza_ghalib_db");
        const data = await db.collection('students').find({}).toArray();
        res.json(data);
    } catch (error) {
        res.json({ error: "Backend error " });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Mirza Ghalib Portal port ${PORT} is running!`);
});

