
'use client'

import axios from "axios";
import { useEffect, useState } from "react"

const Filters = ({price,setPrice,handlePrice}) => {
    const [list, setList] = useState([]);
    const fetchFacilities = async()=>{
        try{
            const {data} = await axios.get('/api/facilities');
            if(data?.facilities){
                setList(data.facilities);
            }
        }catch(err){
            console.log(err);
        }
    };
    useEffect(()=>{
        fetchFacilities();
    },[])
  return (
    <>
    
    <div className=" border-2 border-red-500 rounded-md m-4 h-auto py-10 px-3">
        <label htmlFor="price" className="text-xl mr-3 font-bold">Price : </label>
        <input type="range" name="price" id="price" min={500} max={3000} onChange={(e)=>setPrice(e.target.value)} defaultValue={price?price:''} />
        <span className=" ml-4"> &#8377; {price} </span>
        <div>
            <button className=" w-40 h-10 bg-green-300 cursor-pointer my-3 rounded-full" onClick={handlePrice}>Search</button>

        </div>
        <div className=" my-10">
        <h3 className=" text-xl font-bold my-2">Filter by Facilities</h3>
       {
        list?.map((e)=>{
            return (
                 <p key={e} className=" grid grid-cols-4 my-3">
            <label htmlFor="checkbox" className=" col-span-2">{e}</label>
            <input type="checkbox" name="checkbox" id="checkbox" className=" w-5 h-5 ml-3 col-span-1" />
        </p>
            )
        })
       }
        
    </div>
    </div>
    
    </>
  )
}

export default Filters
