import { useState } from 'react'

const CreateBlog = ({ addBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const handleCreate = async (e) => {
    e.preventDefault()
    await addBlog({ title, author, url })
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={handleCreate}>
        <div>
          title
          <input name="Title" value={title} onChange={({ target }) => setTitle(target.value)} />
        </div>
        <div>
          author
          <input name="Author" value={author} onChange={({ target }) => setAuthor(target.value)} />
        </div>
        <div>
          url
          <input name="Url" value={url} onChange={({ target }) => setUrl(target.value)} />
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default CreateBlog
