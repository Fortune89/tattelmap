
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from './lib/supabaseClient'

function Account() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const getUser = async () => {
      if (!supabase) {
        navigate('/login')
        return
      }

      const { data } = await supabase.auth.getUser()

      if (!data.user) {
        navigate('/login')
        return
      }

      setEmail(data.user.email || '')
    }

    getUser()
  }, [navigate])

  const handleLogout = async () => {
    if (!supabase) {
      navigate('/login')
      return
    }

    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <div className="account-page">
      <div className="account-container">
        <h1>My Account</h1>
        <p>Welcome to ExploreLboro!</p>

        <div className="account-details">
          <h2>Account Details</h2>
          <p><strong>Email:</strong> {email}</p>
        </div>

        <div className="account-options">
          <Link to="/explore">Explore Loughborough</Link>
        </div>

        <button onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </div>
  )
}

export default Account
