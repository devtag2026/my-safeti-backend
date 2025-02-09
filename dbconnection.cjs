const mongoose = require('mongoose');

const dbconnection = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/SafeRoute", {
        });
        console.log("Db connection successful");
    } catch (error) {
        console.log(`Error: ${error}`);
    }
};

module.exports = dbconnection;
