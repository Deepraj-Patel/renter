import connectDB from "@/db";
import Room from '@/models/room-model';

export default async function handler(req,res){
    if(req.method === "GET"){
        connectDB();
        const key = req.query.val;
        
        const rooms = await Room.find({'facilities.name':{$in:key}});
        res.status(200).json({msg:"All Good",rooms});
    }
}