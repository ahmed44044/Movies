import React, { useEffect, useState } from 'react'
import avatar from '../../avatar.jpg'
import { Link } from 'react-router-dom'
import axios from 'axios'
import useFavoritesData from '../../Hooks/useFavoritesData'
export default function MediaItem({movie,index}) {

let {addFav} = useFavoritesData()
  return (
    <>

      <div key={index} className='col-md-2'>
                
                
                
            
                    <div className="movie position-relative">
                    <Link to={'/moviedetails/'+movie.id+'/'+movie.media_type}>
                    {movie.poster_path? <img className='w-100' src={'https://image.tmdb.org/t/p/w500'+movie.poster_path}  alt={movie.title?movie.title: movie.name} /> : ''}
                    {movie.profile_path? <img className='w-100' src={'https://image.tmdb.org/t/p/w500'+movie.profile_path}  alt={movie.title?movie.title: movie.name} /> : ''}
                    {!movie.profile_path && !movie.poster_path? <img className='w-100' src={avatar} alt={movie.title?movie.title: movie.name}/>:''}
                    </Link>
                    <h3 className='h6'>{movie.title} {movie.name}</h3>
                    {movie.vote_average?<div className='vote p-2 text-center position-absolute top-0 end-0'>{movie.vote_average.toFixed(1)}</div> :''}
                    {movie.media_type === 'person'?'':<div onClick={()=>addFav(movie.id,movie.media_type)} className='position-absolute top-0 start-0'><i className="fa-regular fa-heart shadow-lg fs-5 text-success"></i></div>}

                    </div>
                
                
     </div>
     
    </>
  )
}
