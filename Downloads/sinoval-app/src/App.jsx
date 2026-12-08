import { useState } from 'react'
import { Shell } from './components/Shell'
import { Login } from './pages/Login'

export default function App() {
  const [v, setV] = useState('login')
  const [role, setRole] = useState('peserta')
  return v === 'login' ? <Login go={setV} setRole={setRole} /> : <Shell key={role} role={role} go={setV} />
}
