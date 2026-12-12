// =============================================================
//  components/ui/ErrorBoundary.jsx
//
//  Rede de segurança para erros inesperados de renderização:
//  em vez de tela branca, mostra uma mensagem amigável com
//  opção de recarregar a página. Nenhum detalhe técnico
//  (stack, mensagem do erro) é exibido para o usuário.
// =============================================================

import { Component } from 'react'
import { MdErrorOutline } from 'react-icons/md'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { temErro: false }
  }

  static getDerivedStateFromError() {
    return { temErro: true }
  }

  componentDidCatch(error) {
    // Registro apenas no console do navegador, sem exibir
    // detalhes internos na interface.
    console.error('Erro inesperado na interface:', error)
  }

  handleRecarregar = () => {
    window.location.reload()
  }

  render() {
    if (!this.state.temErro) return this.props.children

    return (
      <div
        role="alert"
        className="min-h-screen flex items-center justify-center bg-brand-bg p-4"
      >
        <div className="card max-w-sm w-full flex flex-col items-center text-center gap-3 !p-8">
          <div className="w-14 h-14 rounded-2xl bg-brand-bg border border-brand-border flex items-center justify-center text-brand-orange">
            <MdErrorOutline size={28} />
          </div>
          <h1 className="font-heading text-lg font-bold text-brand-text">
            Algo deu errado
          </h1>
          <p className="text-sm text-brand-text-3 leading-relaxed">
            Ocorreu um erro inesperado. Recarregue a página para
            continuar de onde parou.
          </p>
          <button
            type="button"
            onClick={this.handleRecarregar}
            className="btn-primary mt-2"
          >
            Recarregar página
          </button>
        </div>
      </div>
    )
  }
}
