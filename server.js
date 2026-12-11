require("dotenv").config();

const cors = require("cors");
const mongoose = require("mongoose");
const express = require("express");

const liten = require("./config/liten");
const database = require("./config/db");
const IndexRouter = require("./router/index");

const app = express();

// CORS Configuration
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request Debugging Middleware
app.use((req, res, next) => {

    console.log("Method:", req.method);
    console.log("URL:", req.url);
    console.log("Content-Type:", req.headers["content-type"]);
    console.log("Body received:", req.body !== undefined);

    next();
});


app.use(IndexRouter);

database(mongoose);

liten(app);