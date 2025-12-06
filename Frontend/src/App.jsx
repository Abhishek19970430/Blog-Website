import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Signup from './pages/Signup'
import About from './pages/About'
import Blog from './pages/Blog'
import Home from './pages/Home'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import { Toaster } from 'react-hot-toast'
import Profile from './pages/Dashboard'
import Dashboard from './pages/Dashboard'


const router= createBrowserRouter([
  {
    path:"/about",
    element:<><Navbar/><About/></>
  },

  {
    path:"/blog",
    element:<><Navbar/><Blog/></>
  },

  {
    path:"/",
    element:<><Navbar/><Home/></>
  },

  {
    path:"/login",
    element:<><Navbar/><Login/></>
  },

  {
    path:"/signup",
    element:<><Navbar/><Signup/></>
  },

  {
    path: "/dashboard",
    element: <><Navbar/> <Dashboard/> </>,
    children:[
      {
        path:"profile",
        element:<Profile/>
      }
    ]

  }

])



const App = () => {
  return (
    <div>
      <RouterProvider router={router}/>
      <Toaster position="bottom-right" reverseOrder={false} />
    </div>
     
  )
}

export default App
