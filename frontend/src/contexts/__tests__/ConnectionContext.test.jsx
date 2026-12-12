// Teste do loader pré-login: não exibe a versão do sistema
import { render, screen } from '@testing-library/react'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { ConnectionProvider } from '../ConnectionContext'

vi.mock('../../hooks/useBackendStatus', () => ({
  useBackendStatus: () => ({
    isOnline: false,
    showLoader: true,
    error: null,
    retry: vi.fn(),
  }),
}))

beforeAll(() => {
  // jsdom não reproduz vídeo; simula o play do loader
  window.HTMLMediaElement.prototype.play = vi.fn().mockResolvedValue(undefined)
  window.HTMLMediaElement.prototype.pause = vi.fn()
})

describe('ConnectionProvider (loader)', () => {
  it('mostra o nome do sistema sem expor a versão', () => {
    const { container } = render(
      <ConnectionProvider>
        <p>app</p>
      </ConnectionProvider>
    )

    expect(screen.getByText("Índio's Manager")).toBeInTheDocument()
    expect(container.textContent).not.toMatch(/v\d+\.\d+\.\d+/)
  })
})
