import React from 'react'
import { Route,Routes } from 'react-router-dom'

import Header from './Header'
const Routerdom = () => {
  return (
    <div>
        <Header/>
        {/* <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/about' element={<About/>}></Route>
            
        </Routes> */}
    </div>
  )
}

export default Routerdom