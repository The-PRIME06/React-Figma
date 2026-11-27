import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from "../assets/Logo (1).svg"
import "./Header.css"

const Header = () => {
  return (
    <header>
        <div className="container">
            <nav>
                <Link to="/"><img src={Logo} alt="" /></Link>
            
                <div className='head-links'>
                    {/* <Link to="/">home</Link> */}
                
                    <NavLink className='nav-links' to="/feature">Feature</NavLink>
                    <NavLink className='nav-links' to="/download">Download</NavLink>
                     <NavLink className='nav-links' to="/pricing">Pricing</NavLink>
                </div>


                <div className='head-btns'>
                     <NavLink className='nav-links' to="/login">Login</NavLink>
                    
                    <button className='head-btn2'>Sign Up</button>
                </div>
            </nav>
        </div>
    </header>
  )
}

export default Header