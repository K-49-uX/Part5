import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

describe('<BlogForm />', () => {
  test('calls createBlog with the right details when a new blog is submitted', async () => {
    const createBlog = vi.fn()
    const user = userEvent.setup()

    render(<BlogForm createBlog={createBlog} />)

    const titleInput = screen.getByPlaceholderText('write blog title')
    const authorInput = screen.getByPlaceholderText('write blog author')
    const urlInput = screen.getByPlaceholderText('write blog url')
    const createButton = screen.getByText('create')

    await user.type(titleInput, 'Testing a form with react-testing-library')
    await user.type(authorInput, 'Kent C. Dodds')
    await user.type(urlInput, 'https://example.com/form-test')
    await user.click(createButton)

    expect(createBlog.mock.calls).toHaveLength(1)
    expect(createBlog.mock.calls[0][0]).toEqual({
      title: 'Testing a form with react-testing-library',
      author: 'Kent C. Dodds',
      url: 'https://example.com/form-test'
    })
  })
})
