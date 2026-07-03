import { render, screen } from '@testing-library/react'
import Blog from './Blog'

describe('<Blog />', () => {
  const blog = {
    title: 'Component testing is done with react-testing-library',
    author: 'Kent C. Dodds',
    url: 'https://example.com/rtl',
    likes: 7,
    user: { username: 'kentcd', name: 'Kent' }
  }

  test('renders title and author but not url or likes by default', () => {
    render(
      <Blog
        blog={blog}
        updateBlog={() => {}}
        deleteBlog={() => {}}
        currentUsername="someone"
      />
    )

    const container = screen.getByText(
      `${blog.title} ${blog.author}`,
      { exact: false }
    )
    expect(container).toBeInTheDocument()
    expect(container).toHaveTextContent(blog.title)
    expect(container).toHaveTextContent(blog.author)

    expect(screen.queryByText(blog.url)).toBeNull()
    expect(screen.queryByText(`likes ${blog.likes}`, { exact: false })).toBeNull()
  })
})
