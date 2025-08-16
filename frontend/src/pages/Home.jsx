import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      <section style={{display:'grid',gridTemplateColumns:'1fr 420px',gap:24,alignItems:'center'}}>
        <div>
          <h1 style={{fontSize:40,margin:0}}>Build a <span style={{background:'linear-gradient(90deg,#8b5cf6,#06b6d4)',WebkitBackgroundClip:'text',color:'transparent'}}>beautiful portfolio</span> in minutes</h1>
          <p className="small" style={{marginTop:12}}>Sign up, fill your details, preview, and share a public link.</p>
          <div style={{marginTop:18}}>
            <Link to="/register" className="btn">Create Profile</Link>
            <Link to="/preview" style={{marginLeft:12}} className="small">Live Preview</Link>
          </div>
          <div style={{marginTop:20,display:'flex',gap:12}}>
            <div className="card small" style={{padding:10}}>🔥 Modern UI</div>
            <div className="card small" style={{padding:10}}>🔐 Auth</div>
            <div className="card small" style={{padding:10}}>🚀 Deploy</div>
          </div>
        </div>
        <div className="card">
          <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200" style={{width:'100%',borderRadius:10}} alt="hero"/>
        </div>
      </section>
    </div>
  )
}
