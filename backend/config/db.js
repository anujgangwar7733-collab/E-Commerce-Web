const mongoose = require("mongoose");

const connnectDB = async() =>{
    try{
       const connnectDB = await mongoose.connect(process.env.MONGO_URI);
        console.log('mongoDB connected sucessfully');
    }

    catch (error){
        console.error('mongoDB connection failed:', error.message);
        proces.exit(1)
    }
};

module.exports = router 