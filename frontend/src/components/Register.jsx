import { useState } from 'react'
import api from '../utils/api'
import { Link, useNavigate } from 'react-router-dom'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e){
    e.preventDefault()
    try{
      const res = await api.register({ name, email, password })
      localStorage.setItem('token', res.token)
      localStorage.setItem('userId', res.user.id)
      localStorage.setItem('userName', res.user.name || '')
      try{ window.dispatchEvent(new CustomEvent('authChanged')) }catch(e){}
      navigate('/contacts')
    }catch(err){
      alert(err.message || 'Error al registrar')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm p-6 bg-slate-800/60 backdrop-blur rounded-lg shadow-lg">
      <h2 className="text-2xl mb-4 text-amber-300 font-semibold">Registrarse</h2>
      <label className="block mb-2 text-slate-200 text-sm">Nombre</label>
      <input value={name} onChange={e=>setName(e.target.value)} className="w-full p-2 mb-3 rounded bg-slate-700 border border-slate-600 text-slate-100" placeholder="Tu nombre" />
      <label className="block mb-2 text-slate-200 text-sm">Email</label>
      <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 mb-3 rounded bg-slate-700 border border-slate-600 text-slate-100" placeholder="tu@correo.com" />
      <label className="block mb-2 text-slate-200 text-sm">Contraseña</label>
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 mb-4 rounded bg-slate-700 border border-slate-600 text-slate-100" placeholder="••••••••" />
      <button className="w-full bg-amber-500 text-slate-900 py-2 rounded font-medium">Crear cuenta</button>
      <div className="mt-4 text-sm text-slate-300">¿Ya tienes cuenta? <Link to="/login" className="text-amber-300">Ingresar</Link></div>
    </form>
  )
}
