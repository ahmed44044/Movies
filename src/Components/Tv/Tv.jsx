import React from 'react'
import MediaItem from '../MediaItem/MediaItem'
import useMoviesData from '../../Hooks/useMoviesData'

export default function Tv() {
  let {trendingTv} = useMoviesData(`https://api.themoviedb.org/3/trending/tv/week?api_key=c1c12ffaf750f05b2b2ca835f731fd96`)
  return (
    <>
      <div className='row py-5'>
            <div className="col-md-4 d-flex align-items-center">
              <div>
                <div className="brdr mb-3 w-25"></div>
                <h2 className='h4'>Trending <br /> TV <br /> To Watch Right Now</h2>
                <p className='lead  py-3'>Most Watched TV by Weeks</p>
                <div className="brdr mt-3 w-100"></div>
              </div>
      
            </div>
            {trendingTv.map((movie,index)=> <MediaItem movie={movie} key={index}/>)}
          </div>
    </>
  )
}
