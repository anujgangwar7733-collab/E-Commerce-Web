const express = require('express');
const cors = require("cors");
const dotenv = require("dotenv");
const connnectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
dotenv.config();
connnectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true}));


app.get('/',(req,res)=>{
  res.send("ShopNest Backend is working Properly!")
})

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/payment', require('./routes/paymentRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));

 

app.listen(5000,()=>{
  console.log("Server is running on port 5000")
})