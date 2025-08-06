

const Header2 = () => {
    const List = [
        {
            name:'Indore'
        },
        {
            name:'Banglore'
        },
        {
            name:'Mumbai'
        },
        {
            name:'Delhi'
        },
        {
            name:'Hydrabad'
        }

    ]
  return (
    <div>
        <div className=' flex px-10 py-2 bg-gray-100 justify-between'>
            {
                List.map((e)=>{
                    return(
                        <span key={e.name}>{e.name}</span>
                    )
                })
            }
        </div>
      
    </div>
  )
}

export default Header2
