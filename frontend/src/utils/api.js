const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

function authHeader(){
  const token = localStorage.getItem('token')
  return token ? { 'Authorization': `Bearer ${token}` } : {}
}

async function request(path, options = {}){
  const res = await fetch(API_URL + path, {
    headers: { 'Content-Type': 'application/json', ...authHeader(), ...(options.headers||{}) },
    ...options
  })
  if(!res.ok){
    const text = await res.text()
    throw new Error(text || res.statusText)
  }
  return res.status === 204 ? null : res.json()
}

export default {
  register: (body) => request('/users/registrarse', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/users/ingresar', { method: 'POST', body: JSON.stringify(body) }),
  createContact: (body) => request('/contacts', { method: 'POST', body: JSON.stringify(body) }),
  getContacts: (userId) => request(`/contacts/user/${userId}`),
  updateContact: (id, body) => request(`/contacts/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  deleteContact: (id) => request(`/contacts/${id}`, { method: 'DELETE' }),
}
