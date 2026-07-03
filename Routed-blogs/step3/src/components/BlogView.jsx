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

  const canRemove = blog.user && user && blog.user.username === user.username

  return (
    <div>
      <h2>{blog.title} {blog.author}</h2>
      <div>{blog.url}</div>
      <div>
        likes {blog.likes}
        {user && <button onClick={handleLike}>like</button>}
      </div>
      <div>{blog.user && blog.user.name}</div>
      {canRemove && <button onClick={handleRemove}>remove</button>}
    </div>
  )
}

export default BlogView
