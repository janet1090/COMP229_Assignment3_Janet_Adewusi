/* @vitest-environment jsdom */
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Home from './Home'

describe('Home page', () => {
  it('shows portfolio navigation links and profile image', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('link', { name: /explore my projects/i })
    ).toHaveAttribute('href', '/projects')

    expect(
      screen.getByRole('link', { name: /let’s connect/i })
    ).toHaveAttribute('href', '/contact')

    expect(
      screen.getByAltText(/adetoun janet adewusi/i)
    ).toBeInTheDocument()
  })
})