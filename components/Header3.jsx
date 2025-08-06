'use client'
const Header3 = () => {
  return (
    <div className='bg-gradient-to-r from-red-600 to-red-400 h-60'>
        <div className=' p-5'>
            <h2 className='text-4xl text-white text-center font-bold'>
                Over 157,000 hotels and homes across 35 countries
                </h2>
            <div className='grid grid-cols-5 mx-23 my-5'>
                <input 
                type='text' 
                placeholder='search..' 
                className=' h-11 outline-none px-3 border-r-2 border-gray-400 bg-white text-lg col-span-2'
                />
                <input 
                type='text' 
                placeholder='search..' 
                className=' h-11 outline-none px-3 border-r-2 border-gray-400  bg-white text-lg col-span-1'
                />
                <input 
                type='text' 
                placeholder='search..' 
                className=' h-11 outline-none px-3 bg-white text-lg col-span-1'
                />
                <button 
                type='submit' 
                className=' h-11 mx-2 px-3 py-2 col-span-1 bg-green-400 hover:cursor-pointer hover:bg-green-600 text-white text-xl'>
                    Search
                </button>

            </div>
            <div className="flex mx-20 my-5 font-bold">
                <button 
                type='submit' 
                className=' h-11 mx-2 px-3 py-2 hover:cursor-pointer text-white  mr-5'>
                    Continue your search
                </button>
                 <button 
                type='submit' 
                className=' h-11 mx-2 px-3 py-2 hover:cursor-pointer hover:bg-slate-500 border-2 border-white text-white mr-5 rounded-xl'>
                    Stay on rent in india
                </button>
            </div>
        </div>
      
    </div>
  );
};

export default Header3
