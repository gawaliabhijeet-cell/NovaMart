const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "1.1.1.1"]);


const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes")
const orderRoutes = require("./routes/oderRoutes")
const paymentRoutes = require("./routes/paymentRoutes")
const analyticsRoutes = require("./routes/analyticsRoutes")

dotenv.config();
connectDB();

const app = express();
app.use("/uploads", require("express").static(path.join(__dirname, "uploads")));
app.use(cors());
app.use(express.json());    
app.use(express.urlencoded({ extended: true }));            

app.get("/", (req, res) => {
  res.send("Hello from backend");
});

app.use("/api/auth", userRoutes);    
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/analytics", analyticsRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {              
    
  console.log(`Server is running on port ${PORT}`);
});