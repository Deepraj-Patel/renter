import jwt from "jsonwebtoken";
import Home from "@/models/home";
import HouseRoom from "@/models/houseRoom";
import connectDB from "@/db";
export default async function handler(req,res){
    if(req.method === "GET"){
        try{
            connectDB();
            const token = req.headers.authoruzation?.split("")[1];
            const decoded = jwt.verify(token,process.env.JWT_SECRET);
            const home = await Home.findOne({ownerId:decoded.id});
            let rooms = [];
            if(home){
                rooms = await HouseRoom.find({ownerId:decoded.id});
            }
            res.status(200).json({home,rooms});
        }catch(err){
            res.status(500).json({msg:"Unable to fetch data"});
        }
    }
}