import React from 'react'
import './Axios.css'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
const Useeffect = () => {

    useEffect(() => {
    GetData()
    }, [])
    
        const [data, setData] = useState([]);
    const GetData= async()=>{
        const responce=await axios.get('https://picsum.photos/v2/list?page=2&limit=100');
      setData(responce.data)
      console.log(data);
      
    }
  return (
     <>


   <div className='container'>
    {data.map((elem,idx)=>{
        return <>
        <div key={idx}>
            <img src={elem.download_url} width={100} height={100}/> 
            <p>{elem.author}</p>
        </div>
        </>
    })}
   </div>
   </>
  )
}

export default Useeffect