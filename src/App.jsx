//react-router-dom 
 
import React from 'react'
import { Route, Routes, Link } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/agence'
import Projects from './pages/projects'


const App = () => {
  return (
    <div className='text-white' >

      <div className='h-screen w-full flex fixed z-20 top-0'>
        <div className='h-full w-1/5 bg-black'></div>
        <div className='h-full w-1/5 bg-black'></div>
      <div className='h-full w-1/5 bg-black'></div>
      <div className='h-full w-1/5 bg-black'></div>
      <div className='h-full w-1/5 bg-black'></div>


      </div>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/agence' element={<Agence />}/>
        <Route path='/projects' element={<Projects />}/>
      </Routes>
      </div>
  )
}

export default App