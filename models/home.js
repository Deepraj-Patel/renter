import mongoose from "mongoose";
const HomeSchema = new mongoose.Schema({
    ownerId:{
        type:String,
        required:true
    },
    name:String,
    location:String
});
export default mongoose.models.home || mongoose.model('home',HomeSchema);