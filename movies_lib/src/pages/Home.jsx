  import React, { use } from 'react'
  import {useState, useEffect} from 'react'
  import MovieCard from '../components/MovieCard'

  // import './MoviesGrid.css'
  import Pagination from '../components/Pagination'

  const moviesURL = import.meta.env.VITE_API
  const apiKey = import.meta.env.VITE_API_KEY

  const Home = () => {


      const [popular, setPopular] = useState([])
      const [topRated, setTopRated] = useState([])
      const [playing, setNowPlaying] = useState([])
      const [trending, setTrending] = useState([])


      const [page, setPage] = useState(1)
      const [totalPages, setTotalPages] = useState(0)

      //   const getTopRatedMovies = async (url) => {
      //   const res = await fetch(url)
      //   const data = await res.json()
      //   setTopMovies(data.results)
      //   setTotalPages(data.total_pages)
        
      // }

      useEffect(() => { //Montando url com paginação
        const fetchData = async () => {

      try {
        const resPopular = await fetch(`${moviesURL}popular?${apiKey}&page=${page}`)
        const resTop = await fetch(`${moviesURL}top_rated?${apiKey}&page=${page}`)
        const resNow = await fetch (`${moviesURL}now_playing?${apiKey}&page=${page}`)
        const resTrend = await fetch(`https://api.themoviedb.org/3/trending/movie/day?${apiKey}&page=${page}`)
        

        // window.scrollTo({top: 0, behavior: 'smooth'})
        const dataPopular = await resPopular.json();
        const dataNowPlaying = await resNow.json();
        const dataTrending = await resTrend.json();
        const dataTopRated = await resTop.json();

        setPopular(dataPopular.results);
        setTopRated(dataTopRated.results);
        setNowPlaying(dataNowPlaying.results) 
        setTrending(dataTrending.results)

        setTotalPages(dataPopular.total_pages || 0)
        } 
        catch (error) {
          console.log(error)
        } 
      }

        fetchData();
      }, [page]);
    

      return (
    
        <div className='min-h-screen flex flex-col pl-50 pr-50'>
          <h1 className='title text-white font-bold text-2xl md:text-2xl mb-4 ml-4 mt-4 '>
            Descubra Filmes
          </h1>

        <div className='mb-10 '>
          <h2 className='text-white font-bold text-2xl mb-6 '> Tendências </h2>
            <div className='flex gap-6 overflow-x-scroll scrollbar-hide px-0 pb-4'>
             {trending.map((movie) => (
              <MovieCard 
              key={movie.id}
              movie={movie}
              showlink={false}/>
             ))}
            </div>
          </div>

          <div className='mb-10'>
            <h2 className='text-white font-bold text-2xl mb-4'> Em Cartaz </h2>
            <div className='flex gap-4 overflow-x-scroll scrollbar-hide  pb-4'>
             {playing.map((movie) => (
              <MovieCard 
              key={movie.id}
              movie={movie}
              showlink={false}/>
             ))}
            </div>
          </div>

        <div className='mb-10'>
          <h2 className='text-white font-bold text-2xl mb-4'>Filmes Populares</h2>
          <div className='flex gap-4 overflow-x-scroll scrollbar-hide  pb-4 '>
            {popular.map((movie) => (
              <MovieCard
              key={movie.id}
              movie={movie}
              showlink={false}/>
            ))}
          </div>
        </div>

          <div className='mb-10'>
            <h2 className='text-white font-bold text-2xl mb-4'> Top Rated </h2>
            <div className='flex gap-4 overflow-x-scroll scrollbar-hide pb-4'>
             {topRated.map((movie) => (
              <MovieCard 
              key={movie.id}
              movie={movie}
              showlink={false}/>
             ))}
            </div>
          </div>
          
          {/* <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 ml-4 mr-4'>

          {topMovies.length > 0 &&
           topMovies.map((movie) => 
          <MovieCard
          key={movie.id}
          movie={movie} 
          showLink={false}/>
          )}
        </div> */}
          

          {/* //paginacao */}
          <div className="fixed bottom-1/2 right-4 z-50 transform translate-y-1/2">
          {page < totalPages && ( 
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-full shadow-lg" onClick={() => setPage(page + 1)}> 
          &gt;
          </button>
          )} 
        </div>

          <div className="fixed bottom-1/2 left-4 z-50 transform translate-y-1/2">
            {page > 1 && (
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-full shadow-lg" onClick={() => setPage(page - 1)}>
            &lt;
          </button>
             )}
           </div>

          <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(p) => setPage(p)}/>
          </div>   
        
    )

    
  }

  export default Home