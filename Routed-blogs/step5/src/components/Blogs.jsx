import { Link } from 'react-router-dom'

const Blogs = ({ blogs }) => (
  <div>
    <h2>blogs</h2>
    <ul>
      {blogs.map(blog => (
        <li key={blog.id} className="blog">
          <Link to={`/blogs/${blog.id}`}>{blog.title} {blog.author}</Link>
        </li>
      ))}
    </ul>
  </div>
)

export default Blogs
