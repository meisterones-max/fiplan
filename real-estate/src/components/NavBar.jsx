import React, { useEffect, useState } from 'react'
import {assets} from '../assets/assets'


const NavBar = () => {
  const [showMobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    if(showMobileMenu){
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
      
    }
  }, [showMobileMenu])
  

  return (
    <div className='absolute top-0 left-0 w-full z-10'>
      <div className='container mx-auto flex justify-between
       items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
        <img src={assets.logo} alt='' />
        <ul className='hidden md:flex gap-7 text-white'> 
        <a href='#Header' className='cursor-pointer hover:text-gray-400'>Home</a>
        <a href='#About' className='cursor-pointer hover:text-gray-400'>Sobre</a>
        <a href='#Projects' className='cursor-pointer hover:text-gray-400'>Projetos</a>
        <a href='#Testimonials' className='cursor-pointer hover:text-gray-400'>Avaliações</a>
        
    </ul>
    <button className='hidden md:block bg-white text-black px-8 py-2 rounded-full'>Login</button>
    <img onClick={() => setMobileMenu(true)} src={assets.menu_icon} className='md:hidden w-7' alt='' />
    </div>

    {/* Menu celular */}
      {/* <div className={`md:hidden ${showMobileMenu ? 'fixed w-full' : 'h-0 w-0'}  right-0 top-0 bottom-0 overflow-hidden`}>
      <div className='flex justify-end p-6'>
        <img on onClick={() => setMobileMenu(false)} src={assets.cross_icon} className='w-6' alt='' />
      </div> */}
        {showMobileMenu && (
        <div className='fixed top-0 left-0 w-full h-full bg-white text-black flex flex-col z-20'>
          <div className='flex justify-end p-6'>
            <img 
              onClick={() => setMobileMenu(false)} 
              src={assets.cross_icon} 
              className='w-6 cursor-pointer' 
              alt='fechar menu' 
            />
          </div>
          <ul className='flex flex-col items-center gap-4 mt-5 text-lg font-medium'>
          <a href='#Header' onClick={() => setMobileMenu(false)} className='px-4 py-2 rounded-full'>Home</a>
          <a href='#About' onClick={() => setMobileMenu(false)} className='px-4 py-2 rounded-full'>Sobre</a>
          <a href='#Projects' onClick={() => setMobileMenu(false)} className='px-4 py-2 rounded-full'>Projetos</a>
          <a href='#Testimonials' onClick={() => setMobileMenu(false)} className='px-4 py-2 rounded-full'>Avaliações</a>
</ul>

        </div>
      )}
    </div>
  )
}

export default NavBar

