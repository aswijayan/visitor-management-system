const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
require("./config/db");
const authRoutes = require("./routes/authRoutes");

const visitorRoutes = require("./routes/visitorRoutes");


const app = express(); 

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/visitors", visitorRoutes);

app.get("/", (req,res)=>{
    res.send("Visitor Management Backend is Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
})