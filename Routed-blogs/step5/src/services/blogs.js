import axios from 'axios'
const baseUrl = '/api/blogs'
let token = null

const setToken = newToken => {
  token = `Bearer ${newToken}`
}

const normalize = (blog) => ({
  ...blog,
  id: blog.id || blog._id,
  user: blog.user ? (typeof blog.user === 'object' ? {
    ...blog.user,
    id: blog.user.id || blog.user._id
  } : blog.user) : null
})

const getAll = async () => {
  const res = await axios.get(baseUrl)
  return res.data.map(normalize)
}

const getById = async (id) => {
  const res = await axios.get(`${baseUrl}/${id}`)
  return normalize(res.data)
}

const create = async (blog) => {
  const config = { headers: {} }
  if (token) config.headers.Authorization = token
  const res = await axios.post(baseUrl, blog, config)
  return normalize(res.data)
}

const update = async (id, updatedBlog) => {
  const config = { headers: {} }
  if (token) config.headers.Authorization = token
  const res = await axios.put(`${baseUrl}/${id}`, updatedBlog, config)
  return normalize(res.data)
}

const remove = async (id) => {
  const config = { headers: {} }
  if (token) config.headers.Authorization = token
  const res = await axios.delete(`${baseUrl}/${id}`, config)
  return res.data
}

export default { getAll, getById, create, update, remove, setToken }
