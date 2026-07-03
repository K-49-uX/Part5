import { useState } from 'react'
import loginService from '../services/login'
import blogService from '../services/blogs'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

const Container = styled.div`
  max-width: 480px;
  margin: 32px auto;
  padding: 16px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(15,30,60,0.06);
`
const Title = styled.h2`margin-bottom: 12px;`
const Form = styled.form`display: flex; flex-direction: column; gap: 10px;`
const Label = styled.label`display:flex; flex-direction:column; font-weight:600;`
const Input = styled.input`padding:8px; border-radius:4px; border:1px solid #ccc;`
const Button = styled.button`
  padding:8px 12px;
  border-radius:6px;
  background:#1976d2;
  color:#fff;
  border:none;
  cursor:pointer;
`

const Login = ({ setUser, setNotification }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const user = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(user))
      blogService.setToken(user.token)
      setUser(user)
      setNotification('login successful')
      setTimeout(() => setNotification(null), 3000)
      navigate('/')
    } catch {
      setNotification('wrong credentials')
      setTimeout(() => setNotification(null), 3000)
    }
  }

  return (
    <Container>
      <Title>log in to application</Title>
      <Form onSubmit={handleLogin}>
        <Label>
          username
          <Input name="Username" value={username} onChange={({ target }) => setUsername(target.value)} />
        </Label>
        <Label>
          password
          <Input name="Password" type="password" value={password} onChange={({ target }) => setPassword(target.value)} />
        </Label>
        <Button type="submit">login</Button>
      </Form>
    </Container>
  )
}

export default Login
