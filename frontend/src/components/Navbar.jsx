import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar(){
  const nav = useNavigate()
  const isAuth = !!localStorage.getItem('token')

  const logout = ()=>{
    localStorage.removeItem('token'); nav('/')
  }

  return (
    <div style={{borderBottom:'1px solid rgba(255,255,255,0.04)'}} className="container nav">
      <div className="brand">✨ Portfolio Builder</div>
      <div>
        <Link to="/">Home</Link>
        <Link to="/preview">Preview</Link>
        {isAuth ? <>
          <Link to="/edit">Edit</Link>
          <button onClick={logout} className="btn" style={{marginLeft:8}}>Logout</button>
        </> : <>
          <Link to="/login" style={{marginLeft:8}}>Login</Link>
          <Link to="/register" className="btn" style={{marginLeft:8}}>Get Started</Link>
        </>}
      </div>
    </div>
  )
}
