import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Register from '../components/Register'

export default function RegisterPage(){
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      navigate('/contacts')
    }
  }, [navigate])

  return (
    <div className="flex justify-center items-center h-full">
      <Register />
    </div>
  )
}