import React from 'react'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Download from './pages/Download'
import Pricing from './pages/Pricing'
import Feature from './pages/Feature'
import Footer from './components/Footer'
import Login from './pages/Login'


const App = () => {
  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/feature' element={<Feature/>}/>
        <Route path='/download' element={<Download/>}/>
        <Route path='/pricing' element={<Pricing/>}/>
        <Route path='/login' element={<Login/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
