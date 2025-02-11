import mongoose from 'mongoose';

const connectToDb = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/SafeStreet", {
        });
        console.log("Db connection successful");
    } catch (error) {
        console.log(`Error: ${error}`);
    }
};

export default connectToDb;
