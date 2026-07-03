import { useState, useEffect } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Blogs from './components/Blogs'
import Login from './components/Login'
import blogService from './services/blogs'

const App = () => {
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const logged = window.localStorage.getItem('loggedBlogappUser')
    if (logged) {
      const u = JSON.parse(logged)
      setUser(u)
      blogService.setToken(u.token)
    }
  }, [])

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
    setNotification('logged out')
    setTimeout(() => setNotification(null), 3000)
    navigate('/')
  }

  return (
    <div>
      <nav>
        <Link to="/">blogs</Link>
        {!user && <> | <Link to="/login">login</Link></>}
        {user && (
          <span style={{ marginLeft: 10 }}>
            {user.name} logged in <button onClick={handleLogout}>logout</button>
          </span>
        )}
      </nav>

      {notification && <div className="notification">{notification}</div>}

      <Routes>
        <Route path="/" element={<Blogs user={user} />} />
        <Route path="/login" element={<Login setUser={setUser} setNotification={setNotification} />} />
      </Routes>
    </div>
  )
}

export default App
