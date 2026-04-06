import React from 'react'
import{Routes,Route} from "react-router-dom"
import Home from './Pages/Home'
import Collection from './Pages/Collection'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Products from './Pages/Products'
import Cart from './Pages/Cart'
import Login from './Pages/Login'
import Placeorder from './Pages/Placeorder'
import Orders from './Pages/Orders'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer.jsx'
import Search from './Components/Search.jsx'
function App() {
  return (
    <div className=' px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <Navbar/>
      <Search/>
      <Routes>
            <Route path="/"element={<Home/>}></Route>
            <Route path="/collection"element={<Collection/>}></Route>
            <Route path="/about" element={<About/>}></Route>
            <Route path = "/contact"element={<Contact/>}></Route>
             <Route path="/product/:productId" element={<Products />} />

            <Route path="/cart"element={<Cart/>}></Route>
            <Route path = "/login"element={<Login/>}></Route>
            <Route path = "/placeorder"element={<Placeorder/>}></Route>
            <Route path = "/orders"element={<Orders/>}></Route>
    

      </Routes>

      <Footer/>
      
    </div>
  )
}

export default App
