import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className="font-[face2] flex items-center justify-center gap-2">
      
      <div className="border-2 lg:border-4  border-white 
  hover:border-[#D3FD50] hover:text-[#D3FD50] 
  flex items-center justify-center 
  
  rounded-full uppercase transition-all duration-300">

        <Link 
          to="/projects"
          className="text-[6.5vw] lg: mt-1 -mb-1 px-4 lg:py-1 px-2 py-1"
        >
          Projects
        </Link>
      </div>

      <div className="border-2 lg:border-4  border-white 
  hover:border-[#D3FD50] hover:text-[#D3FD50] 
  flex items-center justify-center 
  
  rounded-full uppercase transition-all duration-300">

        <Link 
          to="/agence"
          className="text-[6.5vw] lg: mt-1 -mb-1 px-4 lg:py-1 px-2 py-1"
        >
          Agence
        </Link>
      </div>

    </div>
  )
}

export default HomeBottomText
