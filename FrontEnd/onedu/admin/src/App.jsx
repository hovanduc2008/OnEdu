import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import AuthLayout from './layouts/AuthLayout'
import AdminLayout from './layouts/AdminLayout'
import Login from './pages/Auth/Login'
import AdminRoutes from './routes/AdminRoutes'

function App() {
  const [count, setCount] = useState(0)

  return (
    <AdminRoutes>
      
    </AdminRoutes>
  )
}

export default App
