import { useState } from 'react'
import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from './components/NavBar'

function App() {


  return (
    <>
      <div className='bg-black/97 '>
        <NavBar/>
        
        <Outlet />
      </div>
      
    </>
  )
}

export default App
