import React, { useEffect, useState } from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout';
import Home from './Components/Home/Home';
import Movies from './Components/Movies/Movies';
import About from './Components/About/About';
import People from './Components/People/People';
import Tv from './Components/Tv/Tv';
import Login from './Components/Login/Login';
import Register from './Components/Register/Register';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import Notfound from './Components/Notfound/Notfound';
import { jwtDecode } from 'jwt-decode';
import MovieDetails from './Components/MovieDetails/MovieDetails';
import Profile from './Components/Profile/Profile';
import ProtectedRouteAuth from './Components/ProtectedRouteAuth/ProtectedRouteAuth';
export default function App() {

  useEffect(()=>{
    if(localStorage.getItem('userTokenLogin') !== null){
        saveUserData()
    }
  },[])
  const [userData,setUserData] = useState(null)
  function saveUserData(){
    let encodedToken= localStorage.getItem('userTokenLogin');
    let decodedToken= jwtDecode(encodedToken);
    setUserData(decodedToken)
  }


  function logOut(){
    localStorage.removeItem('userTokenLogin')
    setUserData(null);
    return <Navigate to='/login'/>
  }
  let routers= createBrowserRouter([
    {path:'/',element:<Layout userData={userData} logOut={logOut}/>,children:[
      {path:'/home',element:<ProtectedRoute saveUserData={saveUserData} userData={userData} ><Home/></ProtectedRoute> },
      {path:'/movies',element:<ProtectedRoute saveUserData={saveUserData} userData={userData} ><Movies/></ProtectedRoute>},
      {path:'/about',element:<ProtectedRoute saveUserData={saveUserData} userData={userData} ><About/></ProtectedRoute> },
      {path:'/people',element:<ProtectedRoute saveUserData={saveUserData} userData={userData} ><People/></ProtectedRoute> },
      {path:'/tv',element:<ProtectedRoute saveUserData={saveUserData} userData={userData} > <Tv/></ProtectedRoute>},
      {path:'/moviedetails/:id/:media_type',element:<ProtectedRoute saveUserData={saveUserData} userData={userData} > <MovieDetails userData={userData}/></ProtectedRoute>},
      {path:'/profile',element:<ProtectedRoute saveUserData={saveUserData} userData={userData} > <Profile saveUserData={saveUserData} userData={userData}/></ProtectedRoute>},
      {path:'/login',element:<ProtectedRouteAuth saveUserData={saveUserData} userData={userData}><Login saveUserData={saveUserData}/></ProtectedRouteAuth> },
      {index:true,element:<ProtectedRouteAuth saveUserData={saveUserData} userData={userData}><Register saveUserData={saveUserData}/></ProtectedRouteAuth> }, 
      {path:'*',element:<Notfound/>},
    ]}
  ])
  return (
   <RouterProvider router={routers}/>
  )
}
