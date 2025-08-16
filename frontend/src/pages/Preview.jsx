import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Preview(){
  const [profile, setProfile] = useState(null)
  useEffect(()=>{
    (async ()=>{
      try{
        const { data } = await api.get('/profile/me')
        if (data?.profile) setProfile(data.profile)
      }catch(e){
        console.error('Failed to fetch profile:', e)}
    })()
  },[])

  if (!profile) return <p>Loading...</p>

  const publicJson = profile.slug ? `${window.location.origin}/api/profile/public?slug=${profile.slug}` : ''

  return (
    <div>
      <div className="card" style={{display:'flex',gap:16,alignItems:'center'}}>
        <img src={profile.avatarUrl || 'https://avatars.githubusercontent.com/u/9919?v=4'} alt="avatar" className="avatar" />
        <div>
          <h2 style={{margin:0}}>{profile.headline || 'Your Headline'}</h2>
          <p className="small">{profile.location}</p>
          {profile.slug && <a className="small" href={publicJson} target="_blank" rel="noreferrer">Public JSON</a>}
        </div>
      </div>

      {profile.bio && <div className="card" style={{marginTop:12}}><p className="small">{profile.bio}</p></div>}

      {profile.skills?.length > 0 && <div style={{marginTop:12}} className="card">
        <h3>Skills</h3>
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:8}}>
          {profile.skills.map((s,i)=>(<span key={i} style={{padding:'6px 10px',borderRadius:8,background:'rgba(255,255,255,0.03)'}}>{s}</span>))}
        </div>
      </div>}

      {profile.projects?.length > 0 && <div style={{marginTop:12}} className="card">
        <h3>Projects</h3>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginTop:8}}>
          {profile.projects.map((p,i)=>(
            <div key={i} className="card">
              <h4 style={{margin:'0 0 8px 0'}}>{p.title}</h4>
              <p className="small">{p.description}</p>
              {p.link && <a className="small" href={p.link} target="_blank" rel="noreferrer">Visit</a>}
            </div>
          ))}
        </div>
      </div>}
    </div>
  )
}
