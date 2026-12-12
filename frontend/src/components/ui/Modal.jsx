// =============================================================
//  components/ui/Modal.jsx
//
//  Modal padrão do sistema (normal ou fullscreen).
//  Acessibilidade: role="dialog", aria-modal, título associado
//  via aria-labelledby, foco inicial no diálogo, Tab contido
//  dentro do modal, Escape para fechar e retorno do foco para
//  o elemento que abriu o modal.
// =============================================================

import { useEffect, useId, useRef } from 'react'
import { MdClose } from 'react-icons/md'
import Portal from './Portal'

// Elementos que podem receber foco dentro do diálogo
const SELETOR_FOCAVEL =
  'a[href], button:not([disabled]), input:not([disabled]), ' +
  'select:not([disabled]), textarea:not([disabled]), ' +
  '[tabindex]:not([tabindex="-1"])'

export default function Modal({
  isOpen, onClose, title, children, size = 'lg', fullscreen = false, overlayClassName = '',
}) {
  const overlayRef = useRef(null)
  const dialogRef = useRef(null)
  const tituloId = useId()

  // onClose em ref: muitos chamadores passam função inline, e o
  // efeito de foco não pode rodar de novo a cada render (isso
  // roubaria o foco de campos enquanto o usuário digita).
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  // Foco inicial, retorno do foco e trava de scroll do body
  useEffect(() => {
    if (!isOpen) return
    const elementoAnterior = document.activeElement
    dialogRef.current?.focus({ preventScroll: true })
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      if (elementoAnterior && document.contains(elementoAnterior)) {
        elementoAnterior.focus({ preventScroll: true })
      }
    }
  }, [isOpen])

  // Escape fecha; Tab circula apenas dentro do diálogo
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return

      const focaveis = [...dialogRef.current.querySelectorAll(SELETOR_FOCAVEL)]
        .filter((el) => el.getClientRects().length > 0)
      if (focaveis.length === 0) {
        e.preventDefault()
        return
      }

      const primeiro = focaveis[0]
      const ultimo = focaveis[focaveis.length - 1]
      const ativo = document.activeElement

      if (e.shiftKey && (ativo === primeiro || ativo === dialogRef.current)) {
        e.preventDefault()
        ultimo.focus()
      } else if (!e.shiftKey && ativo === ultimo) {
        e.preventDefault()
        primeiro.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen])

  if (!isOpen) return null

  const sizeClasses = {
    sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl',
    xl: 'max-w-5xl', '2xl': 'max-w-7xl',
  }

  // Cabeçalho como elemento (não componente) para não remontar
  // o botão de fechar a cada render e perder o foco.
  const cabecalho = (
    <div className="flex items-center justify-between px-6 py-4 border-b border-brand-border flex-shrink-0">
      <h2 id={tituloId} className="font-heading text-lg font-bold text-brand-text">{title}</h2>
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar"
        className="w-8 h-8 rounded-xl flex items-center justify-center text-brand-text-3
                   hover:text-brand-text hover:bg-brand-bg transition-all"
      >
        <MdClose size={18} />
      </button>
    </div>
  )

  const propsDialogo = {
    ref: dialogRef,
    role: 'dialog',
    'aria-modal': true,
    ...(title ? { 'aria-labelledby': tituloId } : { 'aria-label': 'Janela de diálogo' }),
    tabIndex: -1,
  }

  if (fullscreen) {
    return (
      <Portal>
        <div
          {...propsDialogo}
          className="fixed inset-0 bg-brand-bg z-50 flex flex-col animate-fade-in outline-none"
        >
          <div className="bg-brand-surface border-b border-brand-border flex-shrink-0">
            {cabecalho}
          </div>
          <div className="flex-1 overflow-y-auto">{children}</div>
        </div>
      </Portal>
    )
  }

  return (
    <Portal>
      <div
        ref={overlayRef}
        className={`modal-overlay p-4 ${overlayClassName}`}
        onClick={(e) => { if (e.target === overlayRef.current) onClose() }}
      >
        <div
          {...propsDialogo}
          className={`modal-box w-full ${sizeClasses[size]} max-h-[90vh] flex flex-col outline-none`}
        >
          {cabecalho}
          <div className="flex-1 overflow-y-auto">{children}</div>
        </div>
      </div>
    </Portal>
  )
}
