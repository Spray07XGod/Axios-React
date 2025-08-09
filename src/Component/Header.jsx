import React from 'react'

const Header = () => {
  return (
    <div>
        <Link to={<Home/>}>home</Link>
        <Link to={<About/>}>about</Link>
    </div>
  )
}

export default Header