import React from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import {FaStar} from 'react-icons/fa'

const imageUrl = import.meta.env.VITE_IMG
const MovieCard = ({movie, showlink = true}) => {

  const navigate = useNavigate()
  return (
    // <div className='text-white'>
    //     <img src= {imageUrl + movie.poster_path} alt={movie.title} />
    //     <h2 className='text-lg font-bold mt-2 line-clamp-1'>{movie.title}</h2>
    //     <p className='flex items-center text-sm'>
    //         <span className='mr-1 text-yellow-500' ><FaStar/></span> 
    //         {movie.vote_average}
    //     </p>
    //     {showlink && <Link className='mt-2 inline-block bg-white text-black text-sm px-3 py-1 rounded hover:bg-gray-200 transition ease-in-out duration-300' to = {`/movie/${movie.id}`}>Detalhes</Link>}
    // </div>
    <div onClick={() => navigate(`/movie/${movie.id}`)}
    className='relative w-48 md:w-60 lg:w-72 flex-shrink-0 group'>

    
    <div className='relative group rounded-lg overflow-hidden shadow-lg cursor-pointer  '>
        <img 
        src= {imageUrl + movie.poster_path} 
        alt={movie.title}
        className='w-full h-full object-contain rounded-md bg-black transition-transform duration-300 group-hover:scale-115' />

        <div className="absolute inset-0 flex flex-col items-start justify-end 
                      bg-black bg-opacity-100 opacity-0 group-hover:opacity-90 
                      transition-opacity duration-300 p-3">
        <h2 className='text-white text-lg font-bold mb-1 opacity-100'>{movie.title}</h2>
        <p className='text-white text-sm flex items-center gap-1'>
            <FaStar className='flex items-center text-yellow-400 text-sm mb-2'/> {movie.vote_average.toFixed(1)}
        </p>
        {/* {showlink &&  (
        <Link 
         to = {`/movie/${movie.id}`}
         className='mt-2 bg-white text-black text-sm px-3 py-1 rounded hoer:bg-gray-200 transition ease-in-out duration-300 mt-2'>
        </Link>
        )} */}
        </div>
    </div>
    </div>
  )
}

export default MovieCard

