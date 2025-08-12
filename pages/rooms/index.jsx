import Filters from "@/components/Filters";
import Header1 from "@/components/Header1"
import Room from "@/components/room"
import axios from "axios";
import { useState } from "react";


const Rooms = ({rooms}) => {
  
  const [price, setPrice] = useState(3500);
  const [list, setList] = useState([]);
  const handlePrice = async() =>{
    const {data} = await axios.get(`/api/facilities/range?price=${price}`);
    
    if(data?.rooms){
      setList(data.rooms);
    }
  };
  return (
    <>
    <Header1/>
    <div className="grid grid-cols-12">
      <div className=" col-span-3">
        <Filters price={price} setPrice={setPrice} handlePrice={handlePrice}/>
      </div>
      <div className=" col-span-9">

      
    {
       list.length > 0 ? list.map((e)=>{
        return(<div className=" m-5" key={e._id}>
          <Room e={e} />
        </div>)
       }) : rooms 
       ? rooms.map((e)=>{
        return ( 
        <div className=" m-5" key={e._id}>
          <Room e={e} />
        </div>
        );
       }):""
    }
    </div>
</div>
    </>
  )
}
export async function getServerSideProps(ctx){
  const res = await fetch(`${process.env.BASE_URL}/api/rooms?city=${ctx.query.city}`)
  const data = await res.json();
  
 
  return{
    props:{
      rooms:data.rooms?data.rooms : data.allRooms
    },
  };
}
export default Rooms
