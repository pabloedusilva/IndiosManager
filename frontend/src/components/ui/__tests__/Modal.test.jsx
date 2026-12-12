// Testes do Modal: semântica de diálogo, Escape e foco
import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Modal from '../Modal'

function ExemploModal({ onClose }) {
  const [aberto, setAberto] = useState(false)
  const fechar = () => {
    setAberto(false)
    onClose?.()
  }
  return (
    <>
      <button type="button" onClick={() => setAberto(true)}>
        Abrir modal
      </button>
      <Modal isOpen={aberto} onClose={fechar} title="Título do modal">
        <p>Conteúdo do modal</p>
        <button type="button">Ação interna</button>
      </Modal>
    </>
  )
}

describe('Modal', () => {
  it('expõe role dialog com aria-modal e título associado', async () => {
    const user = userEvent.setup()
    render(<ExemploModal />)

    await user.click(screen.getByRole('button', { name: 'Abrir modal' }))

    const dialogo = screen.getByRole('dialog', { name: 'Título do modal' })
    expect(dialogo).toHaveAttribute('aria-modal', 'true')
    expect(
      screen.getByRole('button', { name: 'Fechar' })
    ).toBeInTheDocument()
  })

  it('recebe o foco ao abrir e devolve o foco ao fechar com Escape', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<ExemploModal onClose={onClose} />)

    const botaoAbrir = screen.getByRole('button', { name: 'Abrir modal' })
    await user.click(botaoAbrir)

    expect(screen.getByRole('dialog')).toHaveFocus()

    await user.keyboard('{Escape}')

    expect(onClose).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(botaoAbrir).toHaveFocus()
  })

  it('fecha ao clicar no botão de fechar', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<ExemploModal onClose={onClose} />)

    await user.click(screen.getByRole('button', { name: 'Abrir modal' }))
    await user.click(screen.getByRole('button', { name: 'Fechar' }))

    expect(onClose).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
