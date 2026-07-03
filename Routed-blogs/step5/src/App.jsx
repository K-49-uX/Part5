import { useState, useEffect } from 'react'
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
import Blogs from './components/Blogs'
import Login from './components/Login'
import BlogView from './components/BlogView'
import CreateBlog from './components/CreateBlog'
import blogService from './services/blogs'

const App = () => {
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const [blogs, setBlogs] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchBlogs = async () => {
      const loaded = await blogService.getAll()
      setBlogs(loaded)
    }
    fetchBlogs()

    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
    setNotification('logged out')
    setTimeout(() => setNotification(null), 3000)
    navigate('/')
  }

  const addBlog = async (blog) => {
    const created = await blogService.create(blog)
    setBlogs(blogs.concat(created))
    navigate('/')
  }

  const updateBlog = (id, updated) => {
    setBlogs(blogs.map(b => (b.id === id ? updated : b)))
  }

  const removeBlog = async (id) => {
    await blogService.remove(id)
    setBlogs(blogs.filter(b => b.id !== id))
    navigate('/')
  }

  return (
    <div>
      <nav>
        <Link to="/">blogs</Link>
        {user && <> | <Link to="/create">create</Link></>}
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
        <Route path="/blogs/:id" element={<BlogView user={user} updateBlog={updateBlog} removeBlog={removeBlog} />} />
        <Route path="/create" element={user ? <CreateBlog addBlog={addBlog} /> : <Navigate replace to="/login" />} />
      </Routes>
    </div>
  )
}

export default App
