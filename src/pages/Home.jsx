import React from 'react'
// import Logo2 from "../assets/Logo.svg"
import "../App.css"
import HeroImg from "../assets/laptop image.png"
import Claints from "../assets/Our claints.png"


const Home = () => {
  return (
    <div>
      <div className="container">
        <section className='hero'>
          <div className='hero-text'>
            <h1>Develop Your Life With <span className='h1-spn'>One Step ...</span></h1>
            <h3>Pushing the possibilities of the internet. Good for  the last software. Make it A software night.</h3>
            <div className='f-inp'>
              <input className='inp' type="text" placeholder='Enter your email' />
              <button className='hero-btn'>Send</button>
            </div>
        <div className='hero-btn2'>
              <button className='down'><h5>Android App on</h5><h2>GOOGLE PLAY</h2></button>
            <button className='down'><h5>Available on the</h5> <h2>Apple Store</h2></button>
        </div>
          </div>
          <img src={HeroImg} alt="" />
        </section>
      </div>
      <div className='claint'>
        <img className='clain-img' src={Claints} alt="" />
      </div>
     
   
    </div>
  )
}

export default Home