import React from 'react'
import { RouterProvider } from 'react-router-dom'
import router from './App.route.jsx'
const App = () => {
  return (
    <RouterProvider router={router}></RouterProvider>
  )
}

export default App