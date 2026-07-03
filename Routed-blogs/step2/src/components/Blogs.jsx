import { Link } from 'react-router-dom'

const Blogs = ({ blogs = [] }) => {
  return (
    <div>
      <h2>blogs</h2>
      {blogs.map(blog => (
        <div key={blog.id} className="blog">
          <Link to={`/blogs/${blog.id}`}>{blog.title} {blog.author}</Link>
        </div>
      ))}
    </div>
  )
}

export default Blogs
