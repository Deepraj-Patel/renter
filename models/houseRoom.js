import mongoose from "mongoose";
const RoomSchema = new mongoose.Schema({
    owenerId:{
        type:String,
        required:true
    },
    name:String,
    price:Number,
    status:{
        type:String,
        enum:["available","booked"],
        default:"available"
    }
});
export default mongoose.models.houseRoom || mongoose.model("houseRoom",RoomSchema);