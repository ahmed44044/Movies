import axios from 'axios';
import Joi from 'joi';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

export default function Register({saveUserData}) {

  const [user,setUser] = useState({
    name:'',
    email:'',
    password:'',
    rePassword:'',
    phone:''
  })
  const [error,setError]=useState('')
  let navigate = useNavigate()
  const [isLoading,setIsLoading]= useState(false)
  const [errorList,setErrorList] =useState([])

  function getUserData(e){
    let myUser= {...user};
    myUser[e.target.name]=e.target.value;
    setUser(myUser)
  }
  async function sendUserDataToApi(){
    try {
      const response = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`,user)
      let data = response.data;
      if(response.status === 200 || response.status ===201)
        {
          setIsLoading(false)
          localStorage.setItem('userTokenLogin',data.token)
          saveUserData()
          navigate('/home')
           console.log(response)

      }
  
    } catch (error) {
      if(axios.isAxiosError(error))
      {
        setIsLoading(false)

        const status = error.response?.status;
        const message = error.response?.data || 'something is wrong'
          switch (status) {
            case 400:
              setError("Bad Request: Please check your input.");
              break;
            case 401:
              setError("Unauthorized: Please log in first.");
              break;
            case 403:
              setError("Forbidden: You don’t have permission.");
              break;
            case 404:
              setError("Not Found: API endpoint is missing.");
              break;
            case 409:
              setError("Conflict: This email  already exists.");
              break;
            case 500:
              setError("Server Error: Please try again later.");
              break;
            default:
              setError(`Error: ${message}`);
          }
      }
      else {
      setError("Unexpected error occurred!");
    }
     
    }
  }



  function submitRegisterForm(e){
    e.preventDefault();
    setIsLoading(true)
    let validation = validateRegisterForm()
    if(validation.error){
      setIsLoading(false)
    
      setErrorList(validation.error.details)
    }
    else{
    sendUserDataToApi()

    }
  }



  function validateRegisterForm(){
    let scheme=Joi.object({
      name:Joi.string().min(3).max(18).required(),
      email:Joi.string().email({tlds:{allow:['com','net']}}).required(),
      password:Joi.string().pattern(/^[A-Z][a-z]{2,5}[0-9]{2,5}/).required(),
      rePassword:Joi.string().valid(Joi.ref('password')).required(),
      phone:Joi.string().pattern(/^01[0-2,5][0-9]{8}$/).required()
    })

    return scheme.validate(user,{abortEarly:false})
  }
  return (
    <>
      <div className="w-75 mx-auto py-3">
        <h3 className='my-2'>Registeration Form</h3>
{error ?<small className=" text-danger">
  {error}
</small>:''}

{errorList.map((err,index)=>{ 
  if(err.context.label === 'password'){
    return <div key={index} className='alert alert-danger py-1'>Password must start with UpperCase</div>
  }
  else if(err.context.label === 'rePassword'){
    return  <div key={index} className='alert alert-danger py-1'>rePassword must  matches the password</div>
  }
  else if(err.context.label === 'phone'){
    return  <div key={index} className='alert alert-danger py-1'>phone number invalid </div>
  }
  return <div key={index} className='alert alert-danger py-1'>{err.message}</div>
}
)}
        <form onSubmit={submitRegisterForm}>
          <label htmlFor="name">Name:</label>
          <input onChange={getUserData} type="text" className='form-control my-input my-2' name="name" id="name"/>
          {errorList.filter((err)=>err.context.label === 'name')[0]?
          <small className='text-danger my-1 d-block'>{errorList.filter((err)=> err.context.label ==='name')[0]?.message}</small>
          :''}

          <label htmlFor="email">Email:</label>
          <input onChange={getUserData} type="email" className='form-control my-input my-2' name="email" id="email"/>

          {errorList.filter((err)=>err.context.label === 'email')[0]?
          <small className='text-danger my-1 d-block'>{errorList.filter((err)=> err.context.label ==='email')[0]?.message}</small>
          :''}
          <label htmlFor="password">Password:</label>
          <input onChange={getUserData} type="password" className='form-control my-input my-2' name="password" id="password"/>
            {errorList.filter((err)=>err.context.label === 'password')[0]?
          <small className='text-danger my-1 d-block'>Password Invalid</small>
          :''}
          <label htmlFor="rePassword">rePassword:</label>
          <input onChange={getUserData} type="password" className='form-control my-input my-2' name="rePassword" id="rePassword"/>
          {errorList.filter((err)=>err.context.label === 'rePassword')[0]?
          <small className='text-danger my-1 d-block'>Please make sure the confirmation password matches the password</small>
          :''}
          <label htmlFor="phone">Phone:</label>
          <input onChange={getUserData} type="number" className='form-control my-input my-2' name="phone" id="phone"/>
          {errorList.filter((err)=>err.context.label === 'phone')[0]?
          <small className='text-danger my-1 d-block'>Phone number invalid `must egyption Nubmer`</small>
          :''}
          <button type='submit' className='btn btn-info'>
            {isLoading? <i className='fas fa-spinner fa-spin'></i>:'Register'}
            </button>
        </form>
      </div>  
    </>
  )
}
