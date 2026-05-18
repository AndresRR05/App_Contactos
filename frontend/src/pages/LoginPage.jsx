import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Login from '../components/Login'

export default function LoginPage(){
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      navigate('/contacts')
    }
  }, [navigate])

  return (
    <div className="flex justify-center items-center h-full">
      <Login />
    </div>
  )
}