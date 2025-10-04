import React from 'react'
import avatar from '../../avatar.jpg'
import { Link } from 'react-router-dom'
import useFavoritesData from './../../Hooks/useFavoritesData';

export default function About() {
  let {favoritesMovies,favoritesTv,media_typeTv,media_typeMovie,removeFavMovies}=useFavoritesData();

  return (
    //22148866
    <>
        <>
               <div className='row'>
                  <div className="col-md-4 mb-3 d-flex align-items-center">
                    <div>
                      <div className="brdr mb-3 w-25"></div>
                      <h2 className='h4'>Favorites <br /> Movies <br /> To Watch Right Now</h2>
                      <p className='lead  py-3'>Most Love Movies by Weeks</p>
                      <div className="brdr mt-3 w-100"></div>
                    </div>
            
                  </div>
                  {favoritesMovies.map((movie,index)=> 
      <div key={index} className='col-md-2'>
                
                
                
            
                    <div className="movie position-relative">
                    <Link to={'/moviedetails/'+movie.id+'/'+media_typeMovie}>
                    {movie.poster_path? <img className='w-100' src={'https://image.tmdb.org/t/p/w500'+movie.poster_path}  alt={movie.original_title?movie.original_title: movie.name} /> : ''}
                    {movie.profile_path? <img className='w-100' src={'https://image.tmdb.org/t/p/w500'+movie.profile_path}  alt={movie.original_title?movie.original_title: movie.name} /> : ''}
                    {!movie.profile_path && !movie.poster_path? <img className='w-100' src={avatar} alt={movie.original_title?movie.original_title: movie.name}/>:''}
                    </Link>
                    <h3 className='h6'>{movie.original_title} {movie.name}</h3>
                    {movie.vote_average?<div className='vote p-2 text-center position-absolute top-0 end-0'>{movie.vote_average.toFixed(1)}</div> :''}
                    <div onClick={()=>removeFavMovies(movie.id,media_typeMovie)} className='position-absolute top-0 start-0'><i className="fa-regular fa-heart shadow-lg fs-5 text-danger"></i></div>

                    </div>
                
                
     </div>)}
                </div>
               <div className='row'>
                  <div className="col-md-4 mb-3 d-flex align-items-center">
                    <div>
                      <div className="brdr mb-3 w-25"></div>
                      <h2 className='h4'>Favorites <br /> TV <br /> To Watch Right Now</h2>
                      <p className='lead  py-3'>Most Love Movies by Weeks</p>
                      <div className="brdr mt-3 w-100"></div>
                    </div>
            
                  </div>
                  {favoritesTv.map((movie,index)=> 
      <div key={index} className='col-md-2'>
                           
                    <div className="movie position-relative">
                    <Link to={'/moviedetails/'+movie.id+'/'+media_typeTv}>
                    {movie.poster_path? <img className='w-100' src={'https://image.tmdb.org/t/p/w500'+movie.poster_path}  alt={movie.original_title?movie.original_title: movie.name} /> : ''}
                    {movie.profile_path? <img className='w-100' src={'https://image.tmdb.org/t/p/w500'+movie.profile_path}  alt={movie.original_title?movie.original_title: movie.name} /> : ''}
                    {!movie.profile_path && !movie.poster_path? <img className='w-100' src={avatar} alt={movie.original_title?movie.original_title: movie.name}/>:''}
                    </Link>
                    <h3 className='h6'>{movie.original_title} {movie.name}</h3>
                    {movie.vote_average?<div className='vote p-2 text-center position-absolute top-0 end-0'>{movie.vote_average.toFixed(1)}</div> :''}
                    <div onClick={()=>removeFavMovies(movie.id,media_typeTv)} className='position-absolute top-0 start-0'><i className="fa-regular fa-heart shadow-lg fs-5 text-danger"></i></div>

                    </div>
                
                
     </div>)}
                </div> 
          </>
    </>
  )
}
