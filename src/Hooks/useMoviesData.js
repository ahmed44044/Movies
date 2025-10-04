import axios from 'axios';
import { useEffect, useState } from 'react'

export default function useMoviesData(url) {
      const [trendingMovies,setTrendingMovies]=useState([])
      const [trendingTv,setTrendingTv]=useState([])
      const [trendingPerson,setTrendingPerson]=useState([])
      async function getTrending(func){
        let {data} = await axios.get(url);
        func(data.results)
        // console.log(data.results)
    
      }
      
      useEffect(()=>{
        getTrending(setTrendingMovies)
        getTrending(setTrendingTv)
        getTrending(setTrendingPerson)
      },[])
      return {trendingMovies,trendingPerson,trendingTv}
}
