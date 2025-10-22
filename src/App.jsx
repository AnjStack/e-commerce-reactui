import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Cart from './Components/Cart'
import Login from './Components/Login'
import SignUp from './Components/SignUp'
import { products } from './data'

const App = () => {

  const [data,setData] = useState(products)
  const [cart,setCart] =useState([])

  return (
    <div>
  
   <Router>
     <Navbar setData={setData}/>
    <Routes>
      <Route  path='/' element={<Home data={data} cart={cart} setCart={setCart}/>}/>
      <Route path='/cart' element={<Cart cart={cart}/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signUp' element={<SignUp/>}/>
     
    </Routes>
   </Router>
    </div>
  )
}

export default App