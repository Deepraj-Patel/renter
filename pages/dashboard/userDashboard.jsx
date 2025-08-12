import Header3 from "@/components/Header3"


const userDashboard = () => {
  return (
    <div className=" ml-5 mr-5">
        <div className="flex items-center justify-between grid-col-2  bg-blue-200 mb-5">
        <div className="">admin</div>
      <div className="flex">userName</div>
      
        </div>
        <p>Enter your name</p>
    <div className="flex mb-5 w-70 border-r-2 border-gray-200">
        
        <input className=" w-100 border-2" type="text" placeholder="add name" />
        

      </div>
     
    </div>
  )
}

export default userDashboard;
