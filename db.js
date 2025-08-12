import mongoose from "mongoose";
const URI = process.env.MONGO_URI;
const connectDB = async ()=>{
    try{
        await mongoose.connect(URI);
    console.log("DB connected...");
    }catch(err){
        console.error(err.message);
        process.exit(1);
    }
    
};
export default connectDB;