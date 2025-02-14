import mongoose from 'mongoose';

const connectToDb = async () => {
    try {
        await mongoose.connect(
          "mongodb://admin:admin123@cluster0-shard-00-00.4pih8.mongodb.net:27017,cluster0-shard-00-01.4pih8.mongodb.net:27017,cluster0-shard-00-02.4pih8.mongodb.net:27017/?ssl=true&replicaSet=atlas-iebrxi-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0",
          {}
        );
        console.log("Db connection successful");
    } catch (error) {
        console.log(`Error: ${error}`);
    }
};

export default connectToDb;
