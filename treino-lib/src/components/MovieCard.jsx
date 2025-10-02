import React from 'react'
import {useNavigate, Link, Navigate } from 'react-router-dom'
import {FaStar} from 'react-icons/fa'


  const imageUrl = import.meta.env.VITE_IMG
  const MovieCard = ({movie}) => { 
  const Navigate = useNavigate()

    return (
    <div onClick={() => Navigate(`/movie/${movie.id}`)}
    className='min-w-[200px] max-w-[200px] rounded-lg overflow-hidden shadow-lg cursor-pointer bg-white '>

      
      <img src={imageUrl + movie.poster_path} 
      alt={movie.title}
      className='w-full h-[300px] object-cover '/>

      <div className='p-2'>
        <h3 className='text-sm font-bold truncate'>{movie.title}</h3>
        <p className='text-xs text-gray-600'>⭐{movie.vote_average.toFixed(1)}</p>
        </div>   
    </div>

  )
}
export default MovieCard