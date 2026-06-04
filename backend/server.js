const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();

const uri = "mongodb+srv://24534ad_db_user:divya192007@cluster0.cvkawgo.mongodb.net/?appName=Cluster0";const client = new MongoClient(uri);

async function startServer() {
    try {
        await client.connect();
        console.log("Connected to MongoDB!");

        app.get("/", (req, res) => {
            res.send("My Portfolio Backend is Running!");
        });

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });
    } catch (error) {
        console.error(error);
    }
}

startServer();