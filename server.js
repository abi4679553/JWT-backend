require("dotenv").config();

const mongoose = require("mongoose");
const express = require("express");

const liten = require("./config/liten");
const database = require("./config/db");
const IndexRouter = require("./router/index");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
    console.log("Content-Type:", req.headers["content-type"]);
    console.log("Body received:", req.body !== undefined);
    next();
});

app.use(IndexRouter);

database(mongoose);

liten(app);