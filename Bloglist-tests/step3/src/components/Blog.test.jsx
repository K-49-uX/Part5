import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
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

  test('shows url and likes after the view button is clicked', async () => {
    render(
      <Blog
        blog={blog}
        updateBlog={() => {}}
        deleteBlog={() => {}}
        currentUsername="someone"
      />
    )

    const user = userEvent.setup()
    const viewButton = screen.getByText('view')
    await user.click(viewButton)

    expect(screen.getByText(blog.url)).toBeInTheDocument()
    expect(
      screen.getByText(`likes ${blog.likes}`, { exact: false })
    ).toBeInTheDocument()
    expect(screen.getByText(blog.user.name)).toBeInTheDocument()
  })

  test('clicking the like button twice calls the handler twice', async () => {
    const updateBlog = vi.fn()
    render(
      <Blog
        blog={blog}
        updateBlog={updateBlog}
        deleteBlog={() => {}}
        currentUsername="someone"
      />
    )

    const user = userEvent.setup()
    await user.click(screen.getByText('view'))

    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)

    expect(updateBlog.mock.calls).toHaveLength(2)
    expect(updateBlog.mock.calls[0][0]).toEqual(blog)
    expect(updateBlog.mock.calls[1][0]).toEqual(blog)
  })
})
