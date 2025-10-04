import React from 'react'
import useMoviesData from '../../Hooks/useMoviesData'
import MediaItem from '../MediaItem/MediaItem'

export default function Movies() {
  let {trendingMovies}=useMoviesData(`https://api.themoviedb.org/3/trending/movie/week?api_key=c1c12ffaf750f05b2b2ca835f731fd96`)
  return (
    <>
         <div className='row'>
            <div className="col-md-4 d-flex align-items-center">
              <div>
                <div className="brdr mb-3 w-25"></div>
                <h2 className='h4'>Trending <br /> Movies <br /> To Watch Right Now</h2>
                <p className='lead  py-3'>Most Watched Movies by Weeks</p>
                <div className="brdr mt-3 w-100"></div>
              </div>
      
            </div>
            {trendingMovies.map((movie,index)=> <MediaItem movie={movie} key={index}/>)}
          </div>
    </>
  )
}
