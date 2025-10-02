import React from 'react'
import {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import {BsGraphUp,BsWallet2,BsHourglassSplit,BsFillFileEarmarkTextFill,BsFillArrowRightCircleFill, BsWallet} from 'react-icons/bs'

// import './Movie.css'
import MovieCard from '../components/MovieCard'

const moviesURL = import.meta.env.VITE_API
const apiKey = import.meta.env.VITE_API_KEY

const Movie = () => {
  const {id} = useParams();
  const [movie, setMovie] = useState(null);
  const [showAllCast, setShowAllCast] = useState(false);
  const getMovie = async (url) => {
    const res = await fetch(url)
    const data = await res.json()
    setMovie(data)
  }

  const formatCurrency = (number) =>
  {
    return number.toLocaleString('pt-BR', {style: 'currency', currency: 'USD'})
  }

  

  useEffect(() => {
    const movieUrl = `${moviesURL}${id}?${apiKey}&append_to_response=credits`
    getMovie(movieUrl)
  }, [])

  return (
    <div className='relative min-h-screen text-white'>
    {movie &&(
      <>
      <div className='absolute inset-0 bg-cover bg-center'
      style={{backgroundImage: `url('https://image.tmdb.org/t/p/original/${movie.backdrop_path}')`}}>
      <div className='absolute inset-0 bg-black/70'> </div>
    </div>

       <div className='relative z-10 flex flex-col md:flex-row gap-10 p-10'>
        <img 
        className='rounded-lg w-[300px] h-[450px] object-cover shadow-lg'
        src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} 
        alt={movie.title}/>

        <div className='flex flex-col gap-4 max-w-2xl w-full'>
          <h1 className='text-4xl font-bold'>{movie.title}</h1>
          <p className='italic text-gray-300'>{movie.overview}</p>
        <div>
          <h3 className='flex items-center gap-2 font-semibold'> <BsWallet/>Orçamento:</h3>
          <p>{formatCurrency(movie.budget)}</p>
        </div>

        <div>
          <h3 className='flex items-center gap-2 font-semibold'> <BsGraphUp/>Receita:</h3>
          <p>{formatCurrency(movie.revenue)}</p>
        </div>

        <div>
          <h3 className='flex items-center gap-2 font-semibold'> <BsHourglassSplit/>Duração:</h3>
          <p>{movie.runtime} minutos</p>
        </div>

        {/* <div>
          <h3 className='flex items-center gap-2 font-semibold'> <BsFillFileEarmarkTextFill/>Sinopse:</h3>
          <p>{movie.overview}</p>
        </div> */}
        {/* section */}
        <div className='mt-2'>
          <h2 className='text-2xl font-bold mb-4'>Elenco</h2>
          <div className='flex gap-6 overflow-x-auto scrollbar-hide'>
            {(showAllCast ? movie.credits.cast : movie.credits.cast.slice(0,10))
            .map((cast) => (
              <div key={cast.id}
              className='flex flex-col items-center text-center w-[120px] flex-shrink-0'>
                <img 
                className='w-[120px] h[150px] rounded-lg object-cover shadow-md'
                src= {
                cast.profile_path ? `https://image.tmdb.org/t/p/w300/${cast.profile_path}`
                :"https://via.placeholder.com/300x450}"} alt={cast.name} />
                <p className='text-sm font-medium mt-2'>{cast.name}</p>
                <p className='text-xs text-gray-400'>{cast.character}</p>
              </div>
            ))}
             </div>
             {movie.credits.cast.length > 10 && (
              <div>
                <button onClick={() => setShowAllCast(!showAllCast)}
                  className='mt-4 px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition ease-in-out duration-300'>
                  {showAllCast ? "Mostrar Menos": "Mostrar Mais"}
                </button>
              </div>
             )}
        {/* </div> */}
        </div>
      </div>
    </div>  
  </>
  )}
  </div>
      
  )
}

export default Movie


