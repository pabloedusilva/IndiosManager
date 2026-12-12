// Teste da tela pública de login: não exibe a versão do sistema
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Login from '../Login'

vi.mock('react-router-dom', () => ({
  useNavigate: () => vi.fn(),
}))

vi.mock('../../contexts/AuthContext', () => ({
  useAuth: () => ({
    autenticado: false,
    carregando: false,
    loginFn: vi.fn(),
  }),
}))

vi.mock('../../hooks/useLoginForm', () => ({
  useLoginForm: () => ({
    fields: { usuario: '', senha: '' },
    errors: {},
    loading: false,
    showSenha: false,
    handleChange: vi.fn(),
    handleSubmit: vi.fn(),
    toggleSenha: vi.fn(),
  }),
}))

describe('Login', () => {
  it('mostra o nome do sistema sem expor a versão', () => {
    const { container } = render(<Login />)

    expect(screen.getByText("Índio's Manager")).toBeInTheDocument()
    expect(container.textContent).not.toMatch(/v\d+\.\d+\.\d+/)
  })
})
