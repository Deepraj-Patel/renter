import connectDB from "@/db";
import Room from '@/models/room-model';

export default async function handler(req,res){

    connectDB();
    if(req.method === "GET"){
        const facilities = await Room.find({}).distinct('facilities.name');
        res.status(200).json({msg:"Good",facilities});
    }
}