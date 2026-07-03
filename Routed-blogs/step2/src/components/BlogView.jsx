import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import blogService from '../services/blogs'

const BlogView = ({ user, updateBlog }) => {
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

  if (!blog) return <div>loading...</div>

  return (
    <div>
      <h2>{blog.title} {blog.author}</h2>
      <div>{blog.url}</div>
      <div>
        likes {blog.likes}
        {user && <button onClick={handleLike}>like</button>}
      </div>
      <div>{blog.user && blog.user.name}</div>
    </div>
  )
}

export default BlogView
