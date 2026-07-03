import React, { useState } from 'react'
import styled from 'styled-components'

const Container = styled.div`max-width:420px;margin:24px auto;padding:16px;background:white;border-radius:8px;box-shadow:0 6px 16px rgba(0,0,0,0.04);`
const Form = styled.form`display:flex;flex-direction:column;gap:8px;`
const Input = styled.input`padding:8px;border-radius:6px;border:1px solid #ddd;`
const Button = styled.button`padding:8px;border-radius:6px;border:none;background:#1976d2;color:white;cursor:pointer;`

const CreateBlog = ({ addBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    addBlog({ title, author, url })
    setTitle(''); setAuthor(''); setUrl('')
  }

  return (
    <Container>
      <h2>create new</h2>
      <Form onSubmit={handleSubmit}>
        <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="title" />
        <Input value={author} onChange={e => setAuthor(e.target.value)} placeholder="author" />
        <Input value={url} onChange={e => setUrl(e.target.value)} placeholder="url" />
        <Button type="submit">create</Button>
      </Form>
    </Container>
  )
}

export default CreateBlog
