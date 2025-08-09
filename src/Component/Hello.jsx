import React from 'react'
import { useState } from 'react';
import './Hello.css'
const Hello = () => {

    const fromhandel=(e)=>{
       e.preventDefault();
      }

      const handelclick=()=>{
        console.log("Hello!...->" +user);
        alert(`Hello-> ${user}`)
        setUser('');
      }

    const [user, setUser] = useState('');
  return (
    <>
    <form onSubmit={(e)=>fromhandel(e)}>
<input value={user} type="text" placeholder='Enetr Your Name' onChange={(e)=>setUser(e.target.value)}/>

<button onClick={handelclick} className='btn'>Enter</button>

    </form>
    </>
  )
}

export default Hello