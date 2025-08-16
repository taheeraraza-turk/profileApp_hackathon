import React, { useState } from 'react'
import api from '../api'
import { useNavigate, Link } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  const submit = async (e)=>{
    e.preventDefault()
    setLoading(true)
    try{
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('token', data.token)
      setLoading(false)
      nav('/preview', { replace:true })
    }catch(err){
      setLoading(false)
      alert(err?.response?.data?.error || 'Login failed')
    }
  }

  return (
    <div style={{maxWidth:480,margin:'30px auto'}}>
      <div className="card">
        <h2>Welcome back</h2>
        <p className="small">Sign in to continue</p>
        <form onSubmit={submit} style={{marginTop:12}}>
          <input required className="input" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)}/>
          <div style={{position:'relative'}}>
            <input className="input" style={{paddingRight:40}} required type={show ? 'text' : 'password'} placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
            <button type="button" aria-label="toggle" onClick={()=>setShow(s=>!s)} style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',background:'transparent',border:'none',color:'inherit'}}>{show? <FaEyeSlash/> : <FaEye/>}</button>
          </div>
          <button disabled={loading} className="btn" style={{width:'100%',marginTop:12}}>{loading ? 'Logging...' : 'Login'}</button>
        </form>
        <p className="small" style={{marginTop:12}}>No account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  )
}
