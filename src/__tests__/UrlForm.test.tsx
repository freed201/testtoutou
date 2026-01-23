import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../app/App'

describe('UrlForm validation', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('désactive le bouton et affiche un message pour une URL invalide', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByLabelText(/URL du site/i)
    await user.type(input, 'example.com')

    expect(
      screen.getByText(/doit commencer par http:\/\/ ou https:\/\//i),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /analyser/i })).toBeDisabled()
  })
})

