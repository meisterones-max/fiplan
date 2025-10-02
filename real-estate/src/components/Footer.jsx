import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden' id='Footer'>
        <div className='container mx-auto flex flex-col md:flex-row justify-between items-start'>
            <div className='w-full md:w-1/3 mb-8 md:mb-0'>
                <img src={assets.logo_dark} alt=""  />
                <p className='text-gray-400 mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            </div>
            <div className='w-full md:w-1/5 mb-8 md:mb-0'>
                <h3 className='text-white text-lg font-bold mb-4'>Empresa</h3>
                <ul className='flex flex-col gap-2 text-gray-400 '>
                    <a href="#Header" className='hover:text-white'>Home</a>
                    <a href="#About" className='hover:text-white'>Sobre</a>
                    <a href="#Projects" className='hover:text-white'>Projetos</a>
                    <a href="#Testimonials" className='hover:text-white'>Avaliações</a>
                </ul>
            </div>
            <div className='w-full md:w-1/3'>
            <h3 className='text-white text-lg font-bold mb-4'>Inscreva-se para receber nossas novidades</h3>
            <p className='text-gray-400 mb-1'>Ultimas novidades, dicas e promocoes</p>
             <div>
                <input className='p-2 rounded bg-gray-800 text-gray-400 brorder border-gray-700 focus:outline-none w-full md:w-auto mr-2' type="email"  placeholder='Digite seu email'/>
                <button className='mt-2  py-2 px-4 rounded bg-blue-500 text-white w-full md:w-auto'>Enviar</button>
            </div>
            </div>
           </div>
        <div className='border-t border-gray-700 py-4 mt-10 text-center text-gray-400'>
                copyright 
            </div>
    </div>
    
  )
}

export default Footer