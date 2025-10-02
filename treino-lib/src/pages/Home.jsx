import React from 'react'
import { useState, useEffect } from 'react'
import MovieCard from '../components/MovieCard'

const moviesURL = import.meta.env.VITE_API
const apiKey = import.meta.env.VITE_API_KEY
const imageUrl = import.meta.env.VITE_IMG
const Home = () => {

  const [popular,setPopular] = useState([])
  const [topRated, setTopRated] = useState([])
  const [playing , setNowPlaying] = useState([])

  useEffect(() => {
    const fecthData = async () => {
      try {
        const resPopular = await fetch(`${moviesURL}popular?${apiKey}`)
        const resTop = await fetch(`${moviesURL}top_rated?${apiKey}`)
        const resNow = await fetch (`${moviesURL}now_playing?${apiKey}`)

        const dataPopular = await resPopular.json();
        const dataTop = await resTop.json()
        const dataNow = await resNow.json()

        setPopular(dataPopular.results)
        setTopRated(dataTop.results)
        setNowPlaying(dataNow.results)

      } catch (error) {
        console.log(error)
      }
    }
    fecthData()
  }, [])


  return (

   

    <div className='min-h-screen flex flex-col'>
       <div
        className="relative h-[500px] w-full bg-cover bg-center "
        style={{ backgroundImage: `url(${imageUrl + playing[0]?.backdrop_path})` }}
>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent"></div>
        <div className="absolute bottom-10 left-10 text-white max-w-xl">
          <h1 className="text-4xl font-bold ml-15">{playing[0]?.title}</h1>
          <p className="mt-2 text-lg line-clamp-3 ml-15">{playing[0]?.overview}</p>
        </div>
      </div>

      <h1 className='title text-black font-bold text-2xl md:text-2xl mb-4 ml-4 mt-4 '> 
       
       </h1>
       
       <div className='mb-10 ml-20 mr-20 px-6'>
        <h2 className='text-black font-bold text-2xl mb-6'> Em cartaz</h2>
         <div className='flex gap-4 overflow-x-scroll scrollbar-hide py-2'>
            {playing.map((movie) => (
             <MovieCard
              key={movie.id}
              movie={movie}
              />
            ))}
         </div>
       </div>

        <div className='mb-10  ml-20 mr-20 px-6'>
        <h2 className='text-black font-bold text-2xl mb-6'> Filmes Populares</h2>
         <div className='flex gap-4 overflow-x-scroll scrollbar-hide py-2'>
            {popular.map((movie) => (
              <MovieCard
              key={movie.id}
              movie={movie}/>
            ))}
         </div>
       </div>

        <div className='mb-10  ml-20 mr-20 px-6'>
        <h2 className='text-black font-bold text-2xl mb-6'> Top Rated</h2>
         <div className='flex gap-4 overflow-x-scroll scrollbar-hide py-2'>
            {topRated.map((movie) => (
              <MovieCard
              key={movie.id}
              movie={movie}
              />
            ))}
         </div>
       </div>


    </div>
  )
}

export default Home