import { useState } from 'react'
import './App.css'
import Login from './component/Login'
import SiginUp from './component/SiginUP'
import Home from './component/Home'
import { RouterProvider,createBrowserRouter } from 'react-router-dom'
function App() {
  const router = createBrowserRouter ([
    {
      path: "/",
      element:<Login />
    },
    {path:"/siginup",
      element:<SiginUp/>
    },
    { path: '/home', element:<Home/>}
  ])
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
