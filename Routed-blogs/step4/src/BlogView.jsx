import React from 'react'

const BlogView = ({ blog, user, onLike, onRemove }) => {
  if (!blog) return null

  const isCreator = blog.user && user && blog.user.username === user.username

  return (
    <div>
      <h2>{blog.title} {blog.author}</h2>
      <div>{blog.url}</div>
      <div>
        likes {blog.likes}
        {user && <button onClick={onLike}>like</button>}
      </div>
      <div>{blog.user && blog.user.name}</div>
      {isCreator && <button onClick={onRemove}>remove</button>}
    </div>
  )
}

export default BlogView
