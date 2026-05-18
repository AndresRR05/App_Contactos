import { CircleUserRound  } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'


const Header = () => {
  const [logged, setLogged] = useState(typeof window !== 'undefined' && !!localStorage.getItem('token'))
  const [userName, setUserName] = useState(typeof window !== 'undefined' ? localStorage.getItem('userName') : '')

  useEffect(()=>{
    function onAuth(){
      setLogged(!!localStorage.getItem('token'))
      setUserName(localStorage.getItem('userName') || '')
    }
    window.addEventListener('authChanged', onAuth)
    window.addEventListener('storage', onAuth)
    return () => {
      window.removeEventListener('authChanged', onAuth)
      window.removeEventListener('storage', onAuth)
    }
  }, [])

  return (
    <header className="w-full bg-slate-900 text-slate-100 shadow-md">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-amber-500 rounded-md"><CircleUserRound  size={28} strokeWidth={1.75} className="text-slate-900"/></div>
          <h1 className="text-2xl font-semibold">App de Contactos</h1>
        </div>

        <div className="flex items-center gap-4">
          {logged ? (
            <>
              <div className="text-sm text-slate-300">Hola, <span className="text-white font-medium">{userName || 'Usuario'}</span></div>
              <button onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('userId'); localStorage.removeItem('userName'); window.dispatchEvent(new CustomEvent('authChanged')); window.location.href = '/login'; }} className="bg-rose-600 hover:bg-rose-500 transition text-white px-3 py-1 rounded">Cerrar sesión</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-amber-300 hover:underline">Ingresar</Link>
              <Link to="/register" className="text-sm text-slate-300">Regístrate</Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
