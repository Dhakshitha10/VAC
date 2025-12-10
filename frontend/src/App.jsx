import React, { createContext, useState } from 'react'
import User from './components/User'
//import State from './hooks/State.jsx'
import Form from './hooks/Form.jsx'
import { Route, Routes } from 'react-router-dom'
import Home from '../page/Home.jsx'
import Contact from '../page/Contact.jsx'
import About from '../page/About.jsx'
import Service from '../page/Service.jsx'
import Navbar from './components/Navbar.jsx'
import ProductsDetails from '../page/ProductsDetails.jsx'
{/* <page />
<ser></ser>.jsx' */}


export  const userContext=createContext()
const App = () => {
  const [name,setName]=useState("context")
  return (
    <>
    <Form/>
    <Navbar/>
    <Routes>
      <Route path = "/" element={<Home/>}/>
      <Route path = "/About" element={<About/>}/>
      <Route path = "/service" element={<Service/>}/>
      <Route path = "/contact" element={<Contact/>}/>
      <Route path = "/products/:id" element={<ProductsDetails/>}/>
    </Routes>
    <userContext.Provider value={name}>
      <Contact/>
    </userContext.Provider>
     
     {/* <State />
     {<User name="frist" age={2} skills={["HTML","CSS","MERN","JAVA"]}/>}
     <div>App</div>
     <Form/> */}
     </>
  )
}

export default App