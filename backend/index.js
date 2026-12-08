const express = require("express");
const cors = require("cors");   
const dotenv = require("dotenv");
dotenv.config();



const app = express();


app.get("/", (req, res) => {
    res.send("Hello from backend");
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});