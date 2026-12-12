const express = require('express');
const router = express.Router();
const {registerUser, loginUser, us} = require("../controllers/authcontroller");


router.post("/register", registerUser);
router.post("/login",loginUser);
router.post("/user",protect,admin,getusers);


