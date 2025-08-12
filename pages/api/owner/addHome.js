import jwt from "jsonwebtoken";
import Home from "@/models/home";
import connectDB from "@/db";
export default async function handler(req,res){
    
    if(req.method === "POST"){
        
        connectDB();
        try{
            
            const token = req.headers.authorization?.split("")[1];
            
            const decoded = jwt.verify(token,process.env.JWT_SECRET);
            
            const {name,location} = req.body.homeData;
            
            const home = await Home.create({ownerId:decoded.id,name,location});
            res.status(200).json({home});
            
        }catch(err){
            
            res.status(500).json({msg:"Unable to add home"});
        }
    }
}