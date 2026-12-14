const mongoose = require("mongoose");
const dns = require("dns");

const connnectDB = async () => {
    try {
        if (process.env.MONGO_URI?.startsWith("mongodb+srv://")) {
            dns.setServers(["8.8.8.8", "1.1.1.1"]);
        }
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongoDB connected sucessfully");
    } catch (error) {
        console.error("mongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connnectDB;
