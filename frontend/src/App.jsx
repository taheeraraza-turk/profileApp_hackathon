import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Edit from './pages/Edit'
import Preview from './pages/Preview'
import Navbar from './components/Navbar'
import Guard from './components/Guard'

export default function App(){
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/edit" element={<Guard><Edit /></Guard>} />
          <Route path="/preview" element={<Preview />} />
        </Routes>
      </div>
    </>
  )
}
