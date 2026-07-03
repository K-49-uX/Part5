import BlogView from './BlogView'

const App = () => {
  const sample = {
    id: '1', title: 'Sample', author: 'Author', url: 'http://', likes: 0, user: { username: 'creator', name: 'Creator' }
  }
  return (
    <div className="container">
      <h1>Routed Blogs — Step 4</h1>
      <BlogView blog={sample} user={null} />
    </div>
  )
}

export default App
