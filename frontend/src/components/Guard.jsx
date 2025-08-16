import React from 'react'
import { Navigate } from 'react-router-dom'

export default function Guard({ children }){
  const ok = !!localStorage.getItem('token')
  return ok ? children : <Navigate to="/login" replace />
}
