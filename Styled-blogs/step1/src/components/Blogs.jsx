import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import blogService from '../services/blogs'
import styled from 'styled-components'

const List = styled.div`
  max-width: 760px;
  margin: 20px auto;
  background: transparent;
  border-radius: 8px;
`

const Item = styled.div`
  display:flex; justify-content:space-between; align-items:center;
  padding:12px 16px; border-bottom:1px solid #e6eef6; background:linear-gradient(180deg,#ffffff, #fbfdff);
  transition: box-shadow .15s ease, transform .08s ease;
  &:hover{ box-shadow:0 6px 20px rgba(25,118,210,0.06); transform:translateY(-1px); }
`

const Left = styled.div`max-width:75%;`
const Right = styled.div``
const TitleLink = styled(Link)`font-weight:600; color:#073b4c; text-decoration:none; &:hover{ text-decoration:underline }`
const Url = styled.div`margin-top:6px; color:#0366d6; font-size:0.95rem;`
const Meta = styled.div`margin-top:8px; font-size:0.92rem; color:#333;`
const Btn = styled.button`
  background:#1976d2; color:white; border:none; padding:6px 10px; border-radius:6px; cursor:pointer;
  &:hover{ background:#155fa8 }
`
const Danger = styled(Btn)`background:#d32f2f; &:hover{ background:#b02727 }`

const Blogs = ({ blogs = [], user, updateBlog, removeBlog }) => {
  return (
    <List>
      <h2>blogs</h2>
      {blogs.map(blog => (
        <BlogItem key={blog.id} blog={blog} user={user} updateBlog={updateBlog} removeBlog={removeBlog} />
      ))}
    </List>
  )
}

const BlogItem = ({ blog, user, updateBlog, removeBlog }) => {
  const [open, setOpen] = useState(false)

  const handleLike = async () => {
    const updated = { ...blog, likes: (blog.likes || 0) + 1 }
    const res = await blogService.update(blog.id, updated)
    if (updateBlog) updateBlog(blog.id, res)
  }

  const handleRemove = async () => {
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) return
    if (removeBlog) removeBlog(blog.id)
    else await blogService.remove(blog.id)
  }

  const getId = u => (typeof u === 'string' ? u : (u && (u.id || u._id || (u.username ? null : u))))
  const canRemove = Boolean(
    blog.user && user && (
      (blog.user.username && user.username && blog.user.username === user.username) ||
      (getId(blog.user) && (getId(blog.user) === getId(user)))
    )
  )

  return (
    <Item className="blog">
      <Left>
        <TitleLink to={`/blogs/${blog.id}`}>{blog.title} {blog.author}</TitleLink>
        {open && (
          <div>
            <Url><a href={blog.url}>{blog.url}</a></Url>
            <Meta>likes {blog.likes || 0} <Btn onClick={handleLike}>like</Btn></Meta>
            {canRemove && <Meta><Danger onClick={handleRemove}>remove</Danger></Meta>}
          </div>
        )}
      </Left>
      <Right>
        <Btn onClick={() => setOpen(!open)}>{open ? 'hide' : 'view'}</Btn>
      </Right>
    </Item>
  )
}

export default Blogs
