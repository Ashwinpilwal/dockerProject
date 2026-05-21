import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import { handleError, handleSuccess } from '../utils';

const Signup = () => {
    const[signupInfo, setSignupInfo] = useState({
        name: "",
        email: "",
        password: ""
    })
    
    const navigate  = useNavigate();
    const handleChange = (e) => {
        const { name, value } = e.target;
        // console.log(name,": ", value);

        // setSignupInfo(...setSignupInfo, [name] = value)       1)setSignupInfo takes one argument (the new state), but you are passing multiple because of ...signupInfo. 
                                                              // 2)You’re also mutating signupInfo directly (signUp[name] = value), which is not how React state should be updated.
        setSignupInfo((prev)=>({...prev, [name] : value}))
               
         
    }
    // console.log("After Handling: ", signupInfo )

    const handleSignup = async (e) => {
        e.preventDefault();
        console.log(signupInfo);
        const {name, email, password} = signupInfo;
        alert(`${name}, ${email}, ${password}`)
        if(!name || !email || !password){
            return handleError('Please Mention all fields!!')
        }
        try{
            // const url = "http://localhost:8080/auth/signup"
            const url = "https://dockerproject-8855.onrender.com/auth/signup"
            const response  =  await fetch(url, {method: "POST", headers: {'Content-Type': 'application/json'}, body: JSON.stringify(signupInfo)})
     
            const result  = await response.json();
            console.log(result)
            const { success, message, error } = result;
            console.log(result)
            if(success){
                handleSuccess(message);
                setTimeout(()=>{
                    navigate('/login')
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
    <div className='flex justify-around'>
        <div className='flex flex-col gap-5 bg-gray-800 border-2 border-[#ae0000] p-5'>
            <h1 className='flex justify-around bg-gray-700'>Signup</h1>
            <form onSubmit={handleSignup} className='flex flex-col gap-3'>
                <div className='flex gap-3 items-center'>
                    <label htmlFor='name'>name:</label>
                    <input onChange={handleChange} type="text" name='name' autoFocus placeholder='Enter your name' value={signupInfo.name} className='w-120 bg-gray-600 outline-0 px-2 py-1 rounded-lg'/>
                </div>

                <div className='flex gap-3 items-center'>
                    <label htmlFor='email'>Email:</label>
                    <input onChange={handleChange} type="email" name='email' placeholder='Enter your email' value={signupInfo.email} className='w-120 bg-gray-600 outline-0 px-2 py-1 rounded-lg'/>
                </div>
                <div className='flex gap-3 items-center'>
                    <label htmlFor='password'>Password:</label>
                    <input onChange={handleChange} type="password" name='password' placeholder='Enter your password' value={signupInfo.password} className='w-120 bg-gray-600 outline-0 px-2 py-1 rounded-lg'/>
                </div>

                <button type='submit' className='bg-[#9b1111] px-2 rounded-lg'>Signup</button>
                <div>
                    <span>
                        Already have an account?
                        <Link to="/login" className="font-bold underline">Login</Link>
                    </span>
                </div>
            </form>
            <ToastContainer/>
        </div> 
    </div>
  )
}

export default Signup
