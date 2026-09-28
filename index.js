const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require('dotenv').config()


const app = express();
app.use(express.json());
app.use(cors());
const mongoURI=process.env.MONGODB_URL;

mongoose.connect(mongoURI).then(()=>console.log("Connected to MongoDB"))
.catch((err)=>console.log("MongoDB connection Error",err));
app.get("/", (req,res)=>{
  res.send("Hi I am wworking");
});

app.use("/api", require("./routes/userRoutes"));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
