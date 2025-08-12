import connectDB from "@/db";
import Room from '@/models/room-model';

export default async function handler(req,res){
    connectDB();
    // if(req.method === "POST"){
    //     const newRoom = new Room(req.body);
    //     const result = await newRoom.save();
    //     res.status(201).json({msg:"Room added ! ",result});
    // }
    if(req.method === "GET"){
        const rooms = await Room.find({location:req.query.city});
        if(rooms.length > 0){
            return res.status(200).json({msg:"Good",rooms});
        }
        const allRooms = await Room.find({});
        return res.status(200).json({msg:"Good",allRooms});
        
    }
}