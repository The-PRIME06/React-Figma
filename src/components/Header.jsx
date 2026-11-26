import React from 'react'
import { Link } from 'react-router-dom'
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
                    <Link to="/feature">Feature</Link>
                    <Link to="/download">Download</Link>
                     <Link to="/pricing">Pricing</Link>
                </div>


                <div className='head-btns'>
                     <Link to="/login">Login</Link>
                    
                    <button className='head-btn2'>Sign Up</button>
                </div>
            </nav>
        </div>
    </header>
  )
}

export default Header