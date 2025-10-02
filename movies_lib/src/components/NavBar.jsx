import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {BiCameraMovie, BiSearchAlt2} from 'react-icons/bi'
import { useState } from 'react'




const NavBar = () => {
  const [search, setSearch] = useState('')
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault()

    if(!search) return
    navigate(`/search?q=${search}`)
  }



  return (
    <nav className ="text-white flex justify-between items-center p-4 bg-black/30">
         <h2>
        <Link to = "/">
            <BiCameraMovie/>MoviesLib
        </Link>
         </h2>

         <form  className='flex hover:shadow-lg' onSubmit={handleSubmit}>
            <input type ="text"
             placeholder="Pesquisar" 
             onChange={(e) => setSearch(e.target.value)}
             value={search}/>
            <button type="submit">
            <BiSearchAlt2/>
            </button>
         </form>

        </nav>
  )
}

export default NavBar

