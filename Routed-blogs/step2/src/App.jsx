import { useState, useEffect } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Blogs from './components/Blogs'
import Login from './components/Login'
import BlogView from './components/BlogView'
import blogService from './services/blogs'

const App = () => {
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const [blogs, setBlogs] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then(b => setBlogs(b))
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

  const updateBlog = (id, updated) => {
    setBlogs(blogs.map(b => (b.id === id ? updated : b)))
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
        <Route path="/" element={<Blogs blogs={blogs} />} />
        <Route path="/login" element={<Login setUser={setUser} setNotification={setNotification} />} />
        <Route path="/blogs/:id" element={<BlogView user={user} updateBlog={updateBlog} />} />
      </Routes>
    </div>
  )
}

export default App
