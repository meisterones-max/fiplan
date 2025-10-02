import React from 'react'
import { assets } from '../assets/assets'
import {motion} from 'framer-motion'
const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}

      className='flex flex-col items-center justify-center text-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden'
      id='About'>
      <h1 className='text-2xl sm:text-4xl font-bold mb-2'>
        Sobre{' '}
        <span className='underline underline-offset-4 decoration-1 font-light'>
          Real Estate
        </span>
      </h1>

      <p className='text-gray-500 max-w-[20rem] text-center mb-8'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </p>

      <div className='flex flex-col md:flex-row items-center md:items-start gap-8'>
        <img
          src={assets.brand_img}
          alt=''
          className='w-full sm:w-1/2 max-w-lg'
        />

        <div className='flex flex-col items-center md:items-start mt-10 text-gray-600 w-full'>
          <div className='grid grid-cols-2 gap-6 md:gap-10 w-full max-w-[640px] 2xl:pr-28'>
            <div>
              <p className='text-4xl font-medium text-gray-800'>10+</p>
              <p>Anos de experiência</p>
            </div>

            <div>
              <p className='text-4xl font-medium text-gray-800'>12+</p>
              <p>Projetos concluídos</p>
            </div>

            <div>
              <p className='text-4xl font-medium text-gray-800'>20+</p>
              <p>Projetos entregues</p>
            </div>

            <div>
              <p className='text-4xl font-medium text-gray-800'>25+</p>
              <p>Projetos em andamento</p>
            </div>
          </div>

          <p className='my-10 max-w-lg self-start'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

          <button className='bg-blue-600 px-8 py-2 rounded text-white self-start'>
            Saiba Mais
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default About
