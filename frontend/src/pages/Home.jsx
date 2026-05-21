import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';

const Home = () => {
    const [loggedInUser, setLoggedInUser] = useState('');
    const [products, setProducts] = useState('');

    const Navigate = useNavigate();
    useEffect(()=>{
        setLoggedInUser(localStorage.getItem('loggedInUser'))
    })

    const handleLogout = (e) => {
        localStorage.removeItem('token')
        localStorage.removeItem('loggedInUser')

        handleSuccess(`${loggedInUser} Logged Out`)
        setTimeout(()=>{
            Navigate('/login');
        }, 1000)
    }

    const fetchProducts = async() => {
        try{
            // const url = "http://localhost:8080/products"
            const url = "https://dockerproject-8855.onrender.com/products"
            const response  = await fetch(url, {'headers': {'authorization': localStorage.getItem('token')}});

            const result = await response.json();
            // console.log(result)
            setProducts(result);

        }catch{

        }
    }
    
    useEffect(()=>{
        fetchProducts()
    },[])

  return (
    <div>
        <h1>Hello {!loggedInUser?"User":loggedInUser}</h1>
        <button onClick={handleLogout}>Logout</button>
        <h1>Products: </h1>
        <div>
            {
            products && products.map((e, index)=>(
                <div key={index}>{e.name}: {e.price}</div>

            ))
            }
        </div>
        <ToastContainer/>
    </div>
  ) 
}

export default Home
