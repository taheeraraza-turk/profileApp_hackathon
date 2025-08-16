import React, { useState } from 'react'
import api from '../api'
import { useNavigate, Link } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  const submit = async (e)=>{
    e.preventDefault()
    setLoading(true)
    try{
      const { data } = await api.post('/auth/register', { name, email, password })
      localStorage.setItem('token', data.token)
      setLoading(false)
      nav('/edit', { replace:true })
    }catch(err){
      setLoading(false)
      alert(err?.response?.data?.error || 'Register failed')
    }
  }

  return (
    <div style={{maxWidth:520,margin:'30px auto'}}>
      <div className="card">
        <h2>Create account</h2>
        <form onSubmit={submit} style={{marginTop:12}}>
          <input required className="input" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
          <input required className="input" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
          <div style={{position:'relative'}}>
            <input required className="input" style={{paddingRight:40}} placeholder="Password" type={show ? 'text' : 'password'} value={password} onChange={e=>setPassword(e.target.value)} />
            <button type="button" onClick={()=>setShow(s=>!s)} style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',background:'transparent',border:'none'}}>{show? <FaEyeSlash/> : <FaEye/>}</button>
          </div>
          <button disabled={loading} className="btn" style={{width:'100%',marginTop:12}}>{loading ? 'Creating...' : 'Register'}</button>
        </form>
        <p className="small" style={{marginTop:12}}>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}
