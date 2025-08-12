import connectDB from "@/db";
import Room from '@/models/room-model';

export default async function handler(req, res) {
    if (req.method === "GET") {
        connectDB();
        const rooms = await Room.find({ price: { $lte: req.query.price } });
        res.status(200).json({ msg: "Range filter", rooms });

    }
}