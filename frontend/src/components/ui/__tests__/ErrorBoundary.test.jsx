// Testes do ErrorBoundary: fallback amigável sem detalhes técnicos
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import ErrorBoundary from '../ErrorBoundary'

function ComponenteQueQuebra() {
  throw new Error('detalhe interno que não deve aparecer')
}

describe('ErrorBoundary', () => {
  it('renderiza os filhos normalmente quando não há erro', () => {
    render(
      <ErrorBoundary>
        <p>conteúdo normal</p>
      </ErrorBoundary>
    )

    expect(screen.getByText('conteúdo normal')).toBeInTheDocument()
  })

  it('mostra fallback em pt-BR com recarregar, sem expor o erro', () => {
    // Silencia o log esperado do React/componentDidCatch neste teste
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    render(
      <ErrorBoundary>
        <ComponenteQueQuebra />
      </ErrorBoundary>
    )

    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText('Algo deu errado')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Recarregar página' })
    ).toBeInTheDocument()
    expect(
      screen.queryByText(/detalhe interno que não deve aparecer/)
    ).not.toBeInTheDocument()

    consoleSpy.mockRestore()
  })
})
