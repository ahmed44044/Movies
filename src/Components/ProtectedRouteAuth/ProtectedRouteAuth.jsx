import React from 'react'
import Home from '../Home/Home';

export default function ProtectedRouteAuth({userData,children,saveUserData}) {


 if(userData !== null){
    return <Home saveUserData={saveUserData}/>
 }
 else{
    return children;
 }
}
