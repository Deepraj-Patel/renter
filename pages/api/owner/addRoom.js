import jwt from "jsonwebtoken";
import HouseRoom from "@/models/houseRoom";
import connectDB from "@/db";
export default async function handler(req,res){
    if(req.method === "POST"){
        try{
            connectDB();
            const token = req.headers.authorization?.split("")[1];
            const decoded = jwt.verify(token,process.env.JWT_SECRET);
            const {name,price,status} = req.body;
            const houseRoom = await HouseRoom.create({ownerId:decoded.id,name,price,status});
            res.status(200).json({houseRoom});
        }catch(err){
            res.status(500).json({msg:"Unable to add room"});
        }
    }
}