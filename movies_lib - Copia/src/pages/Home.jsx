  import React from 'react'
  import {useState, useEffect} from 'react'
  import MovieCard from '../components/MovieCard'

  import './MoviesGrid.css'
import Pagination from '../components/Pagination'

  const moviesURL = import.meta.env.VITE_API
  const apiKey = import.meta.env.VITE_API_KEY

  const Home = () => {
    
      const [topMovies, setTopMovies] = useState([])
      const [page, setPage] = useState(1)
      const [totalPages, setTotalPages] = useState(0)

        const getTopRatedMovies = async (url) => {
        const res = await fetch(url)
        const data = await res.json()
        setTopMovies(data.results)
        setTotalPages(data.total_pages)
        
      }

      useEffect(() => { //Montando url com paginação
        const topRatedUrl = `${moviesURL}top_rated?${apiKey}&page=${page}`
        window.scrollTo({top: 0, behavior: 'smooth'})
        getTopRatedMovies(topRatedUrl)
        
      }, [page]);

      return (
      <div className='container'>
        <h2 className='title'>Melhores filmes:</h2>
        <div className='movies-container'>
          {topMovies.length > 0 &&
           topMovies.map((movie) => 
          <MovieCard key={movie.id}
          movie={movie} 
          showLink={false}/>
          )}
        </div>

          {/* //paginacao */}
          <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(p) => setPage(p)}/>

          {page < totalPages && (
          <button className="floating-next-button-right" onClick={() => setPage(page + 1)}> &gt;
          </button>
          )}  
          {page > 1 && (
          <button className="floating-next-button-left" onClick={() => setPage(page - 1)}> &lt;
          </button>
          )}      

        </div>
        
    )

    
  }

  export default Home