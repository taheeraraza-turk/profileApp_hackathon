import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Edit(){
  const [profile, setProfile] = useState({
    headline:'', bio:'', avatarUrl:'', location:'', skills:[], projects:[], socials:{}, slug:''
  })
  const [saving, setSaving] = useState(false)

  useEffect(()=>{
    (async ()=>{
      try{
        const { data } = await api.get('/profile/me')
        if (data?.profile) setProfile(prev=>({ ...prev, ...data.profile }))
      }catch(e){
        console.error('Failed to fetch profile:', e)
        alert(e?.response?.data?.error || 'Failed to load profile')
      }
    })()
  },[])

  const update = (k,v) => setProfile(p=>({ ...p, [k]: v }))

  const addProject = ()=> setProfile(p=>({ ...p, projects:[...(p.projects||[]), { title:'', description:'', link:'', tags:[] }] }))

  const removeProject = idx => setProfile(p=>({ ...p, projects: p.projects.filter((_,i)=>i!==idx) }))

  const save = async ()=>{
    setSaving(true)
    try{
      await api.put('/profile/upsert', profile)
      alert('Saved')
    }catch(err){
      alert(err?.response?.data?.error || 'Save failed')
    }finally{ setSaving(false) }
  }

  return (
    <div>
      <h2>Edit profile</h2>
      <div className="grid" style={{gridTemplateColumns:'1fr 1fr',gap:12}}>
        <div className="card">
          <h3>Basics</h3>
          <input className="input" placeholder="Public slug (e.g. taheera)" value={profile.slug} onChange={e=>update('slug', e.target.value)} />
          <input className="input" placeholder="Headline" value={profile.headline} onChange={e=>update('headline', e.target.value)} />
          <textarea className="input" placeholder="Bio" rows="5" value={profile.bio} onChange={e=>update('bio', e.target.value)} />
          <input className="input" placeholder="Avatar URL" value={profile.avatarUrl} onChange={e=>update('avatarUrl', e.target.value)} />
          <input className="input" placeholder="Location" value={profile.location} onChange={e=>update('location', e.target.value)} />
        </div>

        <div className="card">
          <h3>Skills & Socials</h3>
          <input className="input" placeholder="Skills (comma separated)" value={(profile.skills||[]).join(', ')} onChange={e=>update('skills', e.target.value.split(',').map(s=>s.trim()).filter(Boolean))} />
          <input className="input" placeholder="GitHub URL" value={profile.socials.github||''} onChange={e=>update('socials', {...profile.socials, github:e.target.value})} />
          <input className="input" placeholder="LinkedIn URL" value={profile.socials.linkedin||''} onChange={e=>update('socials', {...profile.socials, linkedin:e.target.value})} />
          <input className="input" placeholder="Website URL" value={profile.socials.website||''} onChange={e=>update('socials', {...profile.socials, website:e.target.value})} />
        </div>
      </div>

      <div className="card" style={{marginTop:12}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <h3>Projects</h3>
          <button onClick={addProject} className="btn">+ Add</button>
        </div>
        {(profile.projects||[]).map((p, idx)=>(
          <div key={idx} style={{marginTop:12}}>
            <input className="input" placeholder="Title" value={p.title} onChange={e=>{
              const arr=[...profile.projects]; arr[idx]={...p, title:e.target.value}; update('projects', arr);
            }} />
            <input className="input" placeholder="Description" value={p.description} onChange={e=>{
              const arr=[...profile.projects]; arr[idx]={...p, description:e.target.value}; update('projects', arr);
            }} />
            <div style={{display:'flex',gap:8}}>
              <input className="input" placeholder="Link" value={p.link} onChange={e=>{
                const arr=[...profile.projects]; arr[idx]={...p, link:e.target.value}; update('projects', arr);
              }} />
              <button className="btn" onClick={()=>removeProject(idx)}>Delete</button>
            </div>
            <input className="input" placeholder="Tags (comma separated)" value={(p.tags||[]).join(', ')} onChange={e=>{
              const arr=[...profile.projects]; arr[idx]={...p, tags: e.target.value.split(',').map(s=>s.trim()).filter(Boolean)}; update('projects', arr);
            }} />
          </div>
        ))}
      </div>

      <div style={{display:'flex',justifyContent:'flex-end',marginTop:12}}>
        <button className="btn" onClick={save} disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
      </div>
    </div>
  )
}
