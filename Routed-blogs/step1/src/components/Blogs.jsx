import { useEffect, useState } from 'react'
import blogService from '../services/blogs'

const Blogs = () => {
  const [blogs, setBlogs] = useState([])

  useEffect(() => {
    blogService.getAll().then(b => setBlogs(b))
  }, [])

  return (
    <div>
      <h2>blogs</h2>
      {blogs.map(blog => (
        <div key={blog.id} className="blog">
          {blog.title} {blog.author}
        </div>
      ))}
    </div>
  )
}

export default Blogs
