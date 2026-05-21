import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import { handleError, handleSuccess } from '../utils';

const Login = () => {
    const[loginInfo, setLoginInfo] = useState({
        email: "mikasa@gmail.com",
        password: "mikasa"
    })
    
    const navigate  = useNavigate();
    const handleChange = (e) => {
        const { name, value } = e.target;

        setLoginInfo((prev)=>({...prev, [name] : value}))
               
         
    }


    const handleLogin = async (e) => {
        e.preventDefault();
        console.log(loginInfo);
        const {email, password} = loginInfo;
        alert(email, password)
        if(!email || !password){
            return handleError('Please Mention all fields!!')
        }
        try{
            // const url = "http://localhost:8080/auth/login"
            const url = "https://dockerproject-8855.onrender.com/auth/login"
            const response  =  await fetch(url, {method: "POST", headers: {'Content-Type': 'application/json'}, body: JSON.stringify(loginInfo)})

            console.log(response)
     
            const result  = await response.json();
            console.log(result)
            const { success, message, error, jwtToken, name } = result;
            if(success){
                handleSuccess(message);
                localStorage.setItem('token', jwtToken)
                localStorage.setItem('loggedInUser', name)
                setTimeout(()=>{
                    navigate('/home')
                }, 1000)
            }

            else if (error) {
                const details = error?.details[0].message;
                handleError(details);
            }
             else if (!success) {
                handleError(message);
            }
        } catch{
            handleError("err");
        }
    }

  return (
    <div className='flex justify-around' >
        <div className='flex flex-col gap-5 bg-gray-800 border-2 border-[#ae0000] p-5'> 

            <h1 className='flex justify-around bg-gray-700'>Login-Form(Fill Your data)</h1>
            <form onSubmit={handleLogin} className='flex flex-col gap-3'>

                <div className='flex gap-3 items-center'>
                    <label htmlFor='email'>Email:</label>
                    <input onChange={handleChange} type="email" name='email' placeholder='Enter your email' value={loginInfo.email} className='w-120 bg-gray-600 outline-0 px-2 py-1 rounded-lg'/>
                </div>
                <div className='flex gap-3 items-center'>
                    <label htmlFor='password'>Password:</label>
                    <input onChange={handleChange} type="password" name='password' placeholder='Enter your password' value={loginInfo.password} className='w-120 bg-gray-600 outline-0 px-2 py-1 rounded-lg'/>
                </div>

                <button type='submit' className='bg-[#9b1111] px-2 rounded-lg'>Login</button>
                <div>
                    <span>
                        Don't have an account? 
                        <Link to="/signup" className="font-bold underline">Signup</Link>
                    </span>
                </div>
            </form>
            <ToastContainer/>
        </div>
    </div>
  )
}

export default Login
