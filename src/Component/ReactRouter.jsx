import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from './Home'
import Header from './Header'
const ReactRouter = () => {
  return (
    <div>
        <Header/>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/about' element={<About/>}></Route>
            
        </Routes>
    </div>
  )
}

export default ReactRouter