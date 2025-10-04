import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import avatar from '../../avatar.jpg'
import useFavoritesData from '../../Hooks/useFavoritesData'

export default function MovieDetails() {
  let {addFav} = useFavoritesData()
  
    let params = useParams()
    const [itemDetails,setItemDetails] = useState({})
    const [similar,setSimilar] = useState([])
    async function getItemDetails(){
        let {data}= await axios.get(`https://api.themoviedb.org/3/${params.media_type}/${params.id}?api_key=c1c12ffaf750f05b2b2ca835f731fd96&language=en-US&page=1`)
        console.log(data)
        setItemDetails(data)
    }
    async function getSimilar() {
        if(params.media_type === 'movie' || params.media_type ==='tv'){
             let {data} = await axios.get(`https://api.themoviedb.org/3/${params.media_type}/${params.id}/similar?api_key=c1c12ffaf750f05b2b2ca835f731fd96`)
            setSimilar(data.results)
            console.log(data.results)
        }
       
    }
    function getSim(similarMovie){
        console.log(similar)

         window.location.href=`/moviedetails/${similarMovie.id}/${params.media_type}`

        
    }
    
    useEffect(()=>{
        getItemDetails()
        getSimilar()
    },[])
  return (
    <>
      <div className="row py-3 text-center">
        <div className="col-md-3">
          {itemDetails.poster_path? <img className='w-100' src={'https://image.tmdb.org/t/p/w500'+itemDetails.poster_path}  alt={itemDetails.title?itemDetails.title: itemDetails.name} /> : ''}
          {itemDetails.profile_path? <img className='w-100' src={'https://image.tmdb.org/t/p/w500'+itemDetails.profile_path}  alt={itemDetails.title?itemDetails.title: itemDetails.name} /> : ''}
          {!itemDetails.profile_path && !itemDetails.poster_path? <img className='w-100' src={avatar} alt={itemDetails.title?itemDetails.title: itemDetails.name}/>:''}
        </div>
        <div className="col-md-9">
          <h3 className='h6'>{itemDetails.title} {itemDetails.name}</h3>
          <p className='fs-6'>{itemDetails.overview}</p>
          <div className="row d-flex ">
        {itemDetails.vote_average? <div className="col-md-6  mt-3 ">
            <i className='bg-success p-3'>{Number(itemDetails.vote_average).toFixed(1)}</i>
          </div> :''}
              
          {itemDetails.vote_count? <div className="col-md-6 p-2 mt-3 ">
            <i className='bg-success p-2 '>{itemDetails.vote_count}person</i>
          </div> :''}
        </div>
        </div>
      </div>

      <div className="row">
        {similar?.slice(0,10).map((movie,index)=><div key={index} className='col-md-2'>
       
                    <div  className="movie position-relative">
                    <div onClick={()=>getSim(movie)}>
                 {movie.poster_path? <img className='w-100' src={'https://image.tmdb.org/t/p/w500'+movie.poster_path}  alt={movie.title?movie.title: movie.name} /> : ''}
                    {movie.profile_path? <img className='w-100' src={'https://image.tmdb.org/t/p/w500'+movie.profile_path}  alt={movie.title?movie.title: movie.name} /> : ''}
                    {!movie.profile_path && !movie.poster_path? <img className='w-100' src={avatar} alt={movie.title?movie.title: movie.name}/>:''}
                    <h3 className='h6'>{movie.title} {movie.name}</h3>
                    </div>
                 
                    
                    {movie.vote_average?<div className='vote p-2 text-center position-absolute top-0 end-0'>{movie.vote_average.toFixed(1)}</div> :''}
                    {params.media_type === 'person'?'':<div onClick={()=>addFav(movie.id,params.media_type)} className='position-absolute top-0 start-0'><i className="fa-regular fa-heart shadow-lg fs-5 text-success"></i></div>}

                    </div>
                

     </div>)}
      </div> 
    </>
  )
}
