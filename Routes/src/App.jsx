import { useState } from 'react'
import './App.css'
import Login from './component/Login'
import SiginUp from './component/SiginUP'
import Home from './component/Home'
import Product from './component/Products'
import Phone from './component/Phone'
import Laptop from './component/Laptop'
import { RouterProvider, createBrowserRouter, Route, BrowserRouter, Routes, Link, useParams } from 'react-router-dom'
function App() {
  function User() {
    console.log(useParams())
    const { id } = useParams()
    return <h2>The user profile id is {id}</h2>
  }
  function NotFound() {
    return <h1>Page Not Found</h1>
  }
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home|</Link>
        <Link to="/login">Login|</Link>
        <Link to="/siginup">Sigin UP|</Link>
        <Link to='/user/10'>User link|</Link>
        <Link to='/product'>Product link|</Link>
      </nav>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/siginup' element={<SiginUp />} />
        <Route path='/user/:id' element={<User />} />
        < Route path='/product' element={<Product />}>
          <Route path='laptop' element={<Laptop />} />
          < Route path='phone' element={<Phone />} />
        </Route>
        <Route path='*' element={<NotFound />} />


      </Routes>
    </BrowserRouter>
  )
}

export default App
