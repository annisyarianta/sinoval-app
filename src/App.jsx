import { useState } from 'react'
import { Shell } from './components/Shell'
import { Landing } from './pages/Landing'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { logout, sessionUser } from './store'

export default function App() {
  const [user, setUser] = useState(sessionUser)
  const [v, setV] = useState(user ? 'app' : 'landing')
  const [role, setRole] = useState('peserta')
  const nav = (to) => {
    if (to === 'login' || to === 'landing') {
      if (v === 'app') {
        logout()
        setUser(null)
        setRole('peserta')
      }
    }
    setV(to)
  }
  const auth = { go: nav, setRole, setUser }
  if (v === 'landing') return <Landing go={nav} />
  if (v === 'login') return <Login {...auth} />
  if (v === 'register') return <Register {...auth} />
  return <Shell key={role + (user?.nopeg || '')} role={role} user={user} go={nav} />
}
