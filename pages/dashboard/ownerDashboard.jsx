'use client'
import {useState, useEffect} from "react";
import axios from "axios";
import Cookies from "js-cookie";
export default function OwnerDashboard(){
    const [home, setHome] = useState(null);
    const [rooms,setRooms] = useState([]);
    const [homeData, setHomeData] = useState({name:"",location:""});
    const [roomData, setRoomData] = useState({name:"",price:"",status:"available"});
    const token = Cookies.get("token");
    useEffect(()=>{
        if(token){
            axios.get("/api/owner/getHome",{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }).then((res)=>{
                setHome(res.data.home);
                setRooms(res.data.rooms||[]);
            }).catch(()=>{});
        }
    },[token]);
    //add a home
    const addHome = async() =>{
        try{
            
            const res = await axios.post('/api/owner/addHome',homeData,{
                headers:{Authorization:`Bearer ${token}`},
                
            });
            setHome(res.data.home);
            
            setHomeData({name:"",location:""});
        }catch(err){
            alert(err);
        }
    };
    //add a room
    const addRoom = async()=>{
        try{
            const res = await axios.post("/api/owner/addRoom",roomData,{
                headers:{Authorization:
                    `Bearer ${token}`
                },
            });
            setRooms([...rooms,res.data.room]);
            setRoomData({name:"",price:"",status:"available"});
        }catch(err){
            aler("Error adding room");
        }
    };
    return(
        <div className=" p-20">
            <h1>Owner Dashboard</h1>
            {
                !home?(
                    <div className=" mt-20">
                        <h2>Add your home</h2>
                        <input type="text" placeholder="Home Name" value={homeData.name} onChange={(e)=>
                            setHomeData({...homeData,name:e.target.value})
                        }/>
                        <input type="text" placeholder="Location" value={homeData.location} onChange={(e)=>
                            setHomeData({...homeData,location:e.target.value})
                        }/>
                        <button onClick={addHome}>Add Home</button>
                        </div>
                ):(
                    <div className=" mt-20">
                        <h2>{home.name} - {home.location}</h2>
                        <h3>Add a room</h3>
                        <input type="text" placeholder="Room Name" value={roomData.name} onChange={(e)=>setRoomData({...roomData,name:e.target.value})} />
                        <input type="text" placeholder="Price" value={roomData.price} onChange={(e)=>setRoomData({...roomData,price:e.target.value})} />
                        <select value={roomData.status} onChange={(e)=>setRoomData({...roomData,status:e.target.value})}>
                            <option value="available">Available</option>
                            <option value="booked">Booked</option>
                        </select>
                        <button onClick={addRoom}>Add Room</button>
                        <h3 className=" mt-20"> Rooms</h3>
                        <ul>
                            {
                                rooms.map((room)=>(
                                    <li key={room._id}>{room.name}- &#8377;{room.price}({room.status})</li>
                                ))}
                                </ul>
                                </div>

                                        )
            }
            </div>
    );
}
