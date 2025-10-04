import axios from 'axios';
import { useEffect, useState } from 'react'

export default function useFavoritesData() {
  
const [favoritesMovies, setFavoritesMovie] = useState([]);
const [favoritesTv, setFavoritesTv] = useState([]);
const media_typeMovie='movie';
const media_typeTv = 'tv';
const [loading, setLoading] = useState(false);

const getFavoritesMovies = async (func,mediaType) => {
    try {
      setLoading(true);
      const res = await axios.get(`https://api.themoviedb.org/3/account/22148866/favorite/${mediaType}?language=en-US&page=1&sort_by=created_at.asc`, { headers: { accept: "application/json", Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMWMxMmZmYWY3NTBmMDViMmIyY2E4MzVmNzMxZmQ5NiIsIm5iZiI6MTc1MjYwNTA3OC4yNTUsInN1YiI6IjY4NzZhMTk2YjRkMjc5MjNmZjJiMmQ4YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.CtiynjVMlMAtxxF0xB5VojgIw-cCx6onS0QBiXcpbAk" } });
      if(mediaType==='movie'){func(res.data.results)}
      else{func(res.data.results)}
  
      
    } catch (err) {
      console.error("Error fetching favorites:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };


  async function addFav(movieId,mediaType) {
   try {
      const res = await axios.post("https://api.themoviedb.org/3/account/22148866/favorite", { media_type: mediaType, media_id: movieId, favorite: true }, { headers: { accept: "application/json", Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMWMxMmZmYWY3NTBmMDViMmIyY2E4MzVmNzMxZmQ5NiIsIm5iZiI6MTc1MjYwNTA3OC4yNTUsInN1YiI6IjY4NzZhMTk2YjRkMjc5MjNmZjJiMmQ4YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.CtiynjVMlMAtxxF0xB5VojgIw-cCx6onS0QBiXcpbAk" } });
    
      console.log("Add Favorite Response:", res.data);

     mediaType==='movie'?getFavoritesMovies(setFavoritesMovie,'movies'):
        getFavoritesMovies(setFavoritesTv,media_typeTv)
    
    
      
    } catch (err) {
      console.error("Error adding favorite:", err.response?.data || err.message);
    }


   
  }

  
  async function removeFavMovies(movieId,mediaType) {
   try {
      const res = await axios.post("https://api.themoviedb.org/3/account/22148866/favorite", { media_type: mediaType, media_id: movieId, favorite: false }, { headers: { accept: "application/json", Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMWMxMmZmYWY3NTBmMDViMmIyY2E4MzVmNzMxZmQ5NiIsIm5iZiI6MTc1MjYwNTA3OC4yNTUsInN1YiI6IjY4NzZhMTk2YjRkMjc5MjNmZjJiMmQ4YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.CtiynjVMlMAtxxF0xB5VojgIw-cCx6onS0QBiXcpbAk" } });
    
  
      
    console.log("Delete Favorite Response:", res.data);
    mediaType==='movie'?getFavoritesMovies(setFavoritesMovie,'movies'):
        getFavoritesMovies(setFavoritesTv,media_typeTv)

    return res.data;
  } catch (err) {
    console.error("Error deleting favorite:", err.response?.data || err.message);
  }
}



 
      useEffect(()=>{
       
        getFavoritesMovies(setFavoritesMovie,'movies');
        getFavoritesMovies(setFavoritesTv,media_typeTv);

     
      },[])
      return {addFav,getFavoritesMovies,favoritesMovies,favoritesTv,media_typeTv,media_typeMovie,removeFavMovies}
}

