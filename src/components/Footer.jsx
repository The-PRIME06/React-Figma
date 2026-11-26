import React from 'react'
import Logo from "../assets/Logo (1).svg"
import "./Footer.css"

const Footer = () => {
  return (
    <footer>
        <ul className='foot-list'>
            <li className='foot-items'>
                <img src={Logo} alt="" />
                <p>Software with new look. Live the life that you expect.</p>

            </li>
            <li className='foot-items'>
                <span className='foot-spn'>Useful link</span>
                <p>Behance</p>
                <p>Dribbble</p>


            </li>
            <li className='foot-items'>
                <span className='foot-spn'>Support</span>
                <p>Conditions</p>
                <p>Privecy and policy</p>

            </li>
            <li className='foot-items'>
                <span className='foot-spn'>Contact us</span>
                <p>Contact us</p>
                <p>Downers Grove, IL 60515</p>

            </li>
        </ul>
    </footer>
  )
}

export default Footer