import React from 'react'
import {useState, useEffect} from 'react'
import { useSearchParams } from 'react-router-dom'
import MovieCard from '../components/MovieCard'

import './MoviesGrid.css'

const searchURL = import.meta.env.VITE_SEARCH
const apiKey = import.meta.env.VITE_API_KEY

const Search = () => {
const [searchParams] = useSearchParams()

const [movies, setMovies] = useState([])
const query = searchParams.get("q")


    const getSearchedMovies = async (url) => {
      const res = await fetch(url)
      const data = await res.json()
      setMovies(data.results)

    }

    useEffect(() => { 
      const searchWithQueryURL = `${searchURL}?${apiKey}&query=${query}`

      getSearchedMovies(searchWithQueryURL)

    }, [query]);

  return (
     <div>
      <h1 className='title text-white font-bold text-2xl md:text-2xl mb-4 ml-4 mt-4 '>Resultados para: {query}</h1>
     <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 ml-4 mr-4'>
    

      {/* <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 ml-4 mr-4'> */}
        {movies.length > 0 
        && movies.map((movie) => 
         <MovieCard key={movie.id}
         movie={movie} 
         />
         )}
       {/* </div> */}
      </div>
      </div>

  )
}

export default Search