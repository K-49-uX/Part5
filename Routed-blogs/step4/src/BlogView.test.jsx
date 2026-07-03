import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogView from './BlogView'

describe('BlogView permissions', () => {
  const blog = {
    id: '1',
    title: 'Test Blog',
    author: 'Author',
    url: 'http://example.com',
    likes: 3,
    user: { username: 'creator', name: 'Creator Name' }
  }

  test('non-logged-in sees info but no buttons', () => {
    render(<BlogView blog={blog} user={null} />)
    expect(screen.getByText('Test Blog Author')).toBeInTheDocument()
    expect(screen.getByText('likes 3')).toBeInTheDocument()
    expect(screen.queryByText('like')).toBeNull()
    expect(screen.queryByText('remove')).toBeNull()
  })

  test('logged-in non-creator sees like only', async () => {
    const handleLike = vi.fn()
    render(<BlogView blog={blog} user={{ username: 'other' }} onLike={handleLike} />)
    const likeBtn = screen.getByText('like')
    expect(likeBtn).toBeInTheDocument()
    expect(screen.queryByText('remove')).toBeNull()
    await userEvent.click(likeBtn)
    expect(handleLike).toHaveBeenCalled()
  })

  test('creator sees remove button', () => {
    const handleRemove = vi.fn()
    render(<BlogView blog={blog} user={{ username: 'creator' }} onRemove={handleRemove} />)
    expect(screen.getByText('remove')).toBeInTheDocument()
  })
})
