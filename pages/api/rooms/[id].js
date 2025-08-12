import connectDB from "@/db";
import Room from "@/models/room-model";

export default async function handler(req,res){

    if(req.method ==="GET"){
        connectDB();
        if(req.query.id){
            const room = await Room.findById(req.query.id);
            res.status(200).json({msg:"Good", room});
        }

    }
}