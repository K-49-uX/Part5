import { useState } from 'react'
import styled from 'styled-components'

const Container = styled.div`
  max-width: 640px;
  margin: 24px auto;
  padding: 16px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(15,30,60,0.04);
`
const Title = styled.h2`margin-bottom:12px;`
const Form = styled.form`display:flex; flex-direction:column; gap:10px;`
const Label = styled.label`display:flex; flex-direction:column; font-weight:600;`
const Input = styled.input`padding:8px; border-radius:4px; border:1px solid #ccc;`
const Button = styled.button`
  padding:8px 12px;
  border-radius:6px;
  background:#2e7d32;
  color:#fff;
  border:none;
  cursor:pointer;
  width:fit-content;
`

const CreateBlog = ({ addBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    await addBlog({ title, author, url })
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <Container>
      <Title>Create new</Title>
      <Form onSubmit={handleSubmit}>
        <Label>
          title
          <Input name="Title" value={title} onChange={({ target }) => setTitle(target.value)} />
        </Label>
        <Label>
          author
          <Input name="Author" value={author} onChange={({ target }) => setAuthor(target.value)} />
        </Label>
        <Label>
          url
          <Input name="Url" value={url} onChange={({ target }) => setUrl(target.value)} />
        </Label>
        <Button type="submit">create</Button>
      </Form>
    </Container>
  )
}

export default CreateBlog
