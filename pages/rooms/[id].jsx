'use client'
import Head from "next/head";
import Image from "next/image"
import Cookies from "js-cookie";
import Link from "next/link";
import { useEffect, useState } from "react";


const SingleRoom = ({ room }) => {
  const [auth,setAuth] = useState(false);
  useEffect(()=>{
    const cookies = Cookies.get('user');
    if(cookies){
      setAuth(true);
      return;
    }
    setAuth(false);
  })
  return (
    <>
      <Head>
        <title>{room?.name}</title>
      </Head>
      <div className="w-7/12 mx-auto my-10">

        <Image src={room?.banner} alt='room' height='2000' width='2000' className="w-full h-[300px] my-5 mx-auto" />
        <div className="">
          <h3 className="text-3xl font-bold">{room?.name}</h3>
          <p className="text-xl my-5 text-justify">{room?.description}</p>
          <button className="w-40 h-14 rounded-lg bg-blue-400 text-lg"> Price :&#8377;{room.price}  </button>
          <p className="text-3xl font-bold my-5">Facilities</p>
          <ul className="flex text-xl justify-between">
            {
              room ? room.facilities?.map((ele) => {
                return (
                  <li key={ele.name} className=" mr-10 mb-3 flex items-center">
                    <span>
                      <Image src={ele.img} width={200} height={200} className=" w-8 h-8 rounded-full" />
                    </span>
                    <span className=" ml-5">{ele.name}</span></li>
                )
              }) : ""
            }

          </ul>
          {
            auth ? ( <Link href={`/payment/${room?._id}`}><button className="w-40 h-14 rounded-lg bg-red-400 text-lg cursor-pointer"> Book Now </button></Link>

            ) : (
            <span className="text-2xl">Please <Link href={'/login'} className="text-blue-500">Log in</Link> to get  newOffers !</span>)
          }
        </div>
      </div>
    </>
  );
};
export async function getServerSideProps(ctx) {
  const res = await fetch(`${process.env.BASE_URL}/api/rooms/${ctx.query.id}`);
  const data = await res.json();
  console.log(data);
  return {
    props: {
      room: data.room,
    },
  };
}

export default SingleRoom
