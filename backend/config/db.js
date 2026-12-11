const mongoose = require('mongoose');

const connectDB = async () => {
    try {
     const conn =   await mongoose.connect(process.env.MONGO_URI,{
         family: 4,
      serverSelectionTimeoutMS: 15000,
     })
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
         process.exit(1); // Exit the process with failure
    }   
}
    module.exports = connectDB
        