import React from 'react'
import MediaItem from '../MediaItem/MediaItem'
import useMoviesData from '../../Hooks/useMoviesData'

export default function People() {
  let {trendingPerson} = useMoviesData(`https://api.themoviedb.org/3/trending/person/week?api_key=c1c12ffaf750f05b2b2ca835f731fd96`)
  return (
    <>
       <div className='row py-5'>
            <div className="col-md-4  d-flex align-items-center">
              <div>
                <div className="brdr  mb-3 w-25"></div>
                <h2 className='h4'>Trending <br /> People <br /> To Watch Right Now</h2>
                <p className='lead  py-3'>Most Watched People by weeks</p>
                <div className="brdr mt-3 w-100"></div>
              </div>
      
            </div>
            {trendingPerson.map((movie,index)=> <MediaItem movie={movie} key={index}/>)}
          </div>
    </>
  )
}
