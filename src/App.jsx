import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import DigitalAccessPoint from './pages/DigitalAccessPoint'

import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'
import Services from './pages/Services'
import Login from './pages/auth/Login'
import SignUp from './pages/auth/SignUp'
import AadhaarServices from './pages/Adhar/AadhaarServices'
import AppointmentForm from './pages/AppointmentForm '

const App = () => {
  return (
   
   <Routes>

    <Route  path='/' element={<DigitalAccessPoint/>}  />
    <Route  path='/login' element={<Login/>}  />
    <Route  path='/signup' element={<SignUp/>}  />
    <Route path="/about" element={<AboutUs />} />
    <Route  path='/contact' element={<ContactUs/>}  />
    <Route  path='/services' element={<Services/>}  />
    <Route  path='/adharservices' element={<AadhaarServices/>}  />
    <Route  path='/appointment' element={<AppointmentForm/>}  />
   </Routes>
   
  )
}

export default App
