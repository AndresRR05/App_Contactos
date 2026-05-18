import { useEffect, useState } from 'react'
import api from '../utils/api'

export default function ContactForm({ onCreated }){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [editId, setEditId] = useState(null)
  const userId = localStorage.getItem('userId')

  useEffect(()=>{
    function onEdit(e){
      const contact = e.detail
      if(contact){
        setEditId(contact.id)
        setName(contact.name || '')
        setEmail(contact.email || '')
        setPhone(contact.phone || '')
      }
    }
    window.addEventListener('editContact', onEdit)
    return () => window.removeEventListener('editContact', onEdit)
  }, [])

  async function handleSubmit(e){
    e.preventDefault()
    try{
      if(editId){
        const res = await api.updateContact(editId, { name, email, phone })
        setEditId(null)
        setName(''); setEmail(''); setPhone('')
        window.dispatchEvent(new CustomEvent('contactUpdated', { detail: res }))
        if(onCreated) onCreated(res)
      } else {
        const res = await api.createContact({ userId: Number(userId), name, email, phone })
        setName(''); setEmail(''); setPhone('')
        window.dispatchEvent(new CustomEvent('contactCreated', { detail: res }))
        if(onCreated) onCreated(res)
      }
    }catch(err){
      alert('Error creando/actualizando contacto')
    }
  }

  function handleCancel(){
    setEditId(null)
    setName(''); setEmail(''); setPhone('')
  }

  return (
    <form onSubmit={handleSubmit} className="w-full p-6 bg-slate-800/60 rounded-lg shadow-md">
      <h3 className="text-lg text-slate-100 font-semibold mb-3">{editId ? 'Editar contacto' : 'Agregar contacto'}</h3>
      <input placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} className="w-full p-2 mb-2 rounded bg-slate-700 border border-slate-600 text-slate-100" />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 mb-2 rounded bg-slate-700 border border-slate-600 text-slate-100" />
      <input placeholder="Teléfono" value={phone} onChange={e=>setPhone(e.target.value)} className="w-full p-2 mb-4 rounded bg-slate-700 border border-slate-600 text-slate-100" />
      <div className="flex gap-2">
        <button type="submit" className="flex-1 bg-amber-500 text-slate-900 py-2 rounded font-medium">{editId ? 'Guardar' : 'Crear'}</button>
        {editId && <button type="button" onClick={handleCancel} className="flex-1 bg-slate-600 text-slate-100 py-2 rounded">Cancelar</button>}
      </div>
    </form>
  )
}
