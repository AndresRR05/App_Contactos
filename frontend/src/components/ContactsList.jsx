import { useEffect, useState } from 'react'
import api from '../utils/api'

export default function ContactsList(){
  const [contacts, setContacts] = useState([])
  const userId = localStorage.getItem('userId')

  useEffect(()=>{
    async function load(){
      try{
        const data = await api.getContacts(userId)
        setContacts(data)
      }catch(err){
        console.error(err)
      }
    }
    if(userId) load()
  }, [userId])

  useEffect(()=>{
    // Listen for contact creation/update events and reload list
    function reload(){
      if(!userId) return
      api.getContacts(userId).then(setContacts).catch(console.error)
    }
    window.addEventListener('contactCreated', reload)
    window.addEventListener('contactUpdated', reload)
    return () => {
      window.removeEventListener('contactCreated', reload)
      window.removeEventListener('contactUpdated', reload)
    }
  }, [userId])

  if(!userId) return <div className="text-center text-slate-300">Inicia sesión para ver tus contactos</div>

  return (
    <div className="w-full">
      <h2 className="text-2xl text-slate-100 font-semibold mb-4">Mis Contactos</h2>
      <div className="grid grid-cols-1 gap-4">
        {contacts.length === 0 ? (
          <div className="p-6 bg-slate-800/40 rounded">No tienes contactos todavía. Usa el formulario para agregar uno.</div>
        ) : (
          contacts.map(c => (
            <div key={c.id} className="p-4 bg-slate-800/60 rounded-lg shadow-md flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-slate-900 font-semibold">{(c.name || 'U').charAt(0).toUpperCase()}</div>
                <div>
                  <div className="font-semibold text-slate-100">{c.name}</div>
                  <div className="text-sm text-slate-300">{c.email} • {c.phone}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <a className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded" href={`https://wa.me/${c.phone.replace(/\D/g, '')}`} rel="noreferrer" target="_blank">WhatsApp</a>
                <button onClick={async ()=>{ window.dispatchEvent(new CustomEvent('editContact', { detail: c })) }} className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-3 py-1 rounded">Editar</button>
                <button onClick={async ()=>{ if(confirm('Eliminar contacto?')){ await api.deleteContact(c.id); setContacts(contacts.filter(x=>x.id!==c.id)) } }} className="bg-rose-600 hover:bg-rose-500 text-white px-3 py-1 rounded">Eliminar</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
