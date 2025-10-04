
import MediaItem from '../MediaItem/MediaItem'
import useMoviesData from '../../Hooks/useMoviesData'

export default function Home() {


  let {trendingMovies}= useMoviesData(`https://api.themoviedb.org/3/trending/movie/day?api_key=c1c12ffaf750f05b2b2ca835f731fd96`)
  let {trendingPerson}= useMoviesData(`https://api.themoviedb.org/3/trending/person/day?api_key=c1c12ffaf750f05b2b2ca835f731fd96`)
  let {trendingTv}= useMoviesData(`https://api.themoviedb.org/3/trending/tv/day?api_key=c1c12ffaf750f05b2b2ca835f731fd96`)
  return (<>
  

    <div className='row'>
      <div className="col-md-4 d-flex align-items-center">
        <div>
          <div className="brdr mb-3 w-25"></div>
          <h2 className='h4'>Trending <br /> Movies <br /> To Watch Right Now</h2>
          <p className='lead  py-3'>Most Watched Movies by Days</p>
          <div className="brdr mt-3 w-100"></div>
        </div>

      </div>
      {trendingMovies.slice(0,10).map((movie,index)=> <MediaItem movie={movie} key={index}/>)}
    </div>

    <div className='row py-5'>
      <div className="col-md-4 d-flex align-items-center">
        <div>
          <div className="brdr mb-3 w-25"></div>
          <h2 className='h4'>Trending <br /> TV <br /> To Watch Right Now</h2>
          <p className='lead  py-3'>Most Watched TV by Days</p>
          <div className="brdr mt-3 w-100"></div>
        </div>

      </div>
      {trendingTv.slice(0,10).map((movie,index)=> <MediaItem movie={movie} key={index}/>)}
    </div>

    <div className='row py-5'>
      <div className="col-md-4 d-flex align-items-center">
        <div>
          <div className="brdr mb-3 w-25"></div>
          <h2 className='h4'>Trending <br /> People <br /> To Watch Right Now</h2>
          <p className='lead  py-3'>Most Watched People by Days</p>
          <div className="brdr mt-3 w-100"></div>
        </div>

      </div>
      {trendingPerson.slice(0,10).map((movie,index)=> <MediaItem movie={movie} key={index}/>)}
    </div>

      </>
  )
}
