import React from 'react'
import Video from '../components/Home/Video'
import Homeherotext from '../components/Home/Homeherotext'
import Homebottomtext from '../components/Home/homebottomtext'



const Home = () => {
  return (
   
        <div>
          <div className='h-screen w-screen fixed '><Video/>
      </div>

      <div className='h-screen w-screen pb-5 overflow-hidden  relative flex flex-col'><Homeherotext/>
      </div>
       <div className='h-screen w-screen pb-5 overflow-hidden relative flex flex-col justify-between'><Homebottomtext/>
      </div>


      </div>

       

  )
}

export default Home