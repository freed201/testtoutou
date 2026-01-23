import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import App from '../app/App'
import { PROFILE_DELAYS_MS } from '../api/mock/analyzer'
import type { HistoryItem } from '../utils/storage'

describe('Analyze flow', () => {
  beforeEach(() => {
    window.localStorage.clear()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('affiche un rapport et met à jour l’historique en cas de succès', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(<App />)

    await user.type(screen.getByLabelText(/URL du site/i), 'https://example.com')
    await user.click(screen.getByRole('button', { name: /analyser/i }))

    await vi.advanceTimersByTimeAsync(PROFILE_DELAYS_MS.standard)

    await waitFor(() =>
      expect(screen.getByRole('heading', { name: /rapport/i })).toBeInTheDocument(),
    )

    const history = screen.getByRole('region', {
      name: /historique des analyses/i,
    })
    expect(within(history).getAllByText('https://example.com').length).toBeGreaterThan(0)
  })

  it('affiche une erreur 400 si le serveur rejette l’URL', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(<App />)

    await user.type(
      screen.getByLabelText(/URL du site/i),
      'https://invalid.example',
    )
    await user.click(screen.getByRole('button', { name: /analyser/i }))

    await vi.advanceTimersByTimeAsync(250)

    expect(
      await screen.findByText(/URL invalide pour cet analyseur/i),
    ).toBeInTheDocument()
  })

  it('gère le timeout avec un message et une relance possible', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(<App />)

    await user.type(screen.getByLabelText(/URL du site/i), 'https://timeout.test')
    await user.click(screen.getByRole('button', { name: /analyser/i }))

    await vi.advanceTimersByTimeAsync(PROFILE_DELAYS_MS.standard)

    expect(await screen.findByText(/Délai dépassé/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /relancer/i })).toBeInTheDocument()
  })

  it('restaure l’historique depuis le localStorage au chargement', () => {
    const items: HistoryItem[] = [
      {
        id: 'seed-1',
        url: 'https://example.com',
        profile: 'standard',
        status: 'OK',
        timestamp: new Date('2025-01-01T10:00:00.000Z').toISOString(),
        durationMs: 1200,
      },
    ]
    window.localStorage.setItem('site-analyzer-history', JSON.stringify(items))

    render(<App />)

    const history = screen.getByRole('region', {
      name: /historique des analyses/i,
    })
    expect(within(history).getByText('https://example.com')).toBeInTheDocument()
  })
})

