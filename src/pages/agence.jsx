import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import React, { useEffect, useRef } from 'react'

const agence = () => {
  gsap.registerPlugin(ScrollTrigger);
  const imgDivRef = useRef(null)
  const imgRef = useRef(null)
  const imageArray = [
    "https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7",
    "https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6",
    "https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991",
    "https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64",
    "https://k72.ca/images/teamMembers/SophieA_480x640.jpg?w=480&h=640&fit=crop&s=fcb556060c29623e706dfbc4eeca87ac",
    "https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847",
    "https://k72.ca/images/teamMembers/HugoJoseph_480x640.jpg?w=480&h=640&fit=crop&s=f152025b8a59b062d1e7978b5d6544c3",
    "https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2",
    "https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6",
    "https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a", 
  ];

  useEffect(() => {
  imageArray.forEach(src => {
    const img = new Image();
    img.src = src;
  });
}, []);

  
useGSAP(function(){
    gsap.to(imgDivRef.current,{
      scrollTrigger:{
        trigger:imgDivRef.current,
        start:'top 25%',
        end:'top -100%',
        pin:true,
        scrub:true,
        onUpdate:(elem)=>{
          const imageIndex =Math.round(elem.progress *(imageArray.length - 1));
          console.log(Math.round(elem.progress *(imageArray.length-1)));
          
          imgRef.current.src = imageArray[imageIndex];
        }
      }

  })
  })
  
  return ( 
   
    <div>
      <div className="sec2 h-screen">


       <div className='section1'>
      <div ref={imgDivRef} className='  absolute h-[20vw] rounded-4xl  w-[15vw]  top-55 left-[30vw] overflow-hidden'>
        <img ref={imgRef} className="w-full h-full object-cover" src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" alt="" />
      </div>
      <div className=' relative font-[face2]'>
      <div className='mt-[55vh]'>
        <h1 className='text-[20vw] text-center uppercase leading-[18vw]'>Sixty- <br/> seventh <br/>
          Twelve</h1>
      </div>
      <div className='pl-[40%] mt-20'>
        <p className='text-6xl'> &nbsp; &nbsp;&nbsp;&nbsp; Our curiosity fuels our creativity. We remain humble and say no to big egos, even yours. A brand is alive. It has values, a personality, a history. If we forget that, we might achieve good short-term results, but we'll kill it in the long run. That's why we're committed to providing perspective, to building influential brands.

</p>
      </div>
    </div>
       
       </div>
    
    </div>
    </div>
  )
}

export default agence