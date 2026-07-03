import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import blogService from '../services/blogs'

const BlogView = ({ user, updateBlog, removeBlog }) => {
  const { id } = useParams()
  const [blog, setBlog] = useState(null)

  useEffect(() => {
    const fetch = async () => {
      const b = await blogService.getById(id)
      setBlog(b)
    }
    fetch()
  }, [id])

  const handleLike = async () => {
    if (!user) return
    const updated = { ...blog, likes: (blog.likes || 0) + 1 }
    const res = await blogService.update(blog.id, updated)
    setBlog(res)
    if (updateBlog) updateBlog(blog.id, res)
  }

  const handleRemove = async () => {
    if (!removeBlog) return
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      removeBlog(blog.id)
    }
  }

  if (!blog) return <div>loading...</div>

  const canRemove = user && blog.user && (
    (typeof blog.user === 'string' && blog.user === user.id) ||
    (typeof blog.user === 'object' && blog.user.username === user.username)
  )

  const blogOwner = typeof blog.user === 'object' ? blog.user.name : blog.user

  return (
    <div>
      <h2>{blog.title} {blog.author}</h2>
      <div>{blog.url}</div>
      <div>
        likes {blog.likes}
        {user && <button onClick={handleLike}>like</button>}
      </div>
      <div>{blogOwner}</div>
      {canRemove && <button onClick={handleRemove}>remove</button>}
    </div>
  )
}

export default BlogView
