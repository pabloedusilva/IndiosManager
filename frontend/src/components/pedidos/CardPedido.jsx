import { useState } from 'react'
import { useApp } from '../../contexts/AppContext'
import StatusBadge from '../ui/StatusBadge'
import ConfirmDialog from '../ui/ConfirmDialog'
import ModalPedido from './ModalPedido'
import ModalPagamento from './ModalPagamento'
import ModalAdicionarItens from './ModalAdicionarItens'
import { formatarMoeda, formatarHora } from '../../utils/formatters'
import {
  MdVisibility, MdCancel, MdDoneAll, MdPayment,
  MdMoreVert, MdAccessTime, MdAdd,
} from 'react-icons/md'

const accentMap = {
  preparando: 'border-l-amber-400',
  pronto:     'border-l-emerald-400',
  finalizado: 'border-l-brand-border-2 opacity-60',
  cancelado: 'border-l-red-300 opacity-50',
}

const backgroundHojeMap = {
  preparando: 'bg-amber-100/90 dark:bg-amber-900/30',
  pronto:     'bg-emerald-100/90 dark:bg-emerald-900/30',
  finalizado: 'bg-gray-100/90 dark:bg-gray-900/30',
  cancelado:  'bg-red-100/90 dark:bg-red-900/30',
}

const backgroundAntigoMap = 'bg-gray-200/90 dark:bg-gray-700/40'

const badgeAntigoMap = {
  preparando: 'bg-amber-200 dark:bg-amber-800/60 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-700',
  pronto:     'bg-emerald-200 dark:bg-emerald-800/60 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700',
  finalizado: 'bg-gray-200 dark:bg-gray-800/60 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-700',
  cancelado:  'bg-red-200 dark:bg-red-800/60 text-red-800 dark:text-red-200 border border-red-300 dark:border-red-700',
}

const ringAntigoMap = {
  preparando: 'ring-2 ring-amber-400/50',
  pronto:     'ring-2 ring-emerald-400/50',
  finalizado: 'ring-2 ring-gray-400/50',
  cancelado:  'ring-2 ring-red-400/50',
}

/**
 * Formata a data de forma amigável
 * @param {string} dataISO - Data em formato ISO
 * @returns {string} - Ex: "Hoje 14:30" ou "Ontem 10:15" ou "10/12 15:45"
 */
const formatarDataPedido = (dataISO) => {
  const data = new Date(dataISO)
  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)
  
  const dataPedido = new Date(dataISO)
  dataPedido.setHours(0, 0, 0, 0)
  
  const diffDias = Math.floor((hoje - dataPedido) / (1000 * 60 * 60 * 24))
  
  const hora = formatarHora(dataISO)
  
  if (diffDias === 0) return `Hoje ${hora}`
  if (diffDias === 1) return `Ontem ${hora}`
  
  const dia = String(data.getDate()).padStart(2, '0')
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  return `${dia}/${mes} ${hora}`
}

export default function CardPedido({ pedido, isAntigo = false }) {
  const { marcarPronto, cancelarPedido } = useApp()
  const [showPedido, setShowPedido] = useState(false)
  const [showPagamento, setShowPagamento] = useState(false)
  const [showAdicionarItens, setShowAdicionarItens] = useState(false)
  const [showConfirmCancelar, setShowConfirmCancelar] = useState(false)
  const [menuAberto, setMenuAberto] = useState(false)

  const isAtivo = pedido.status === 'preparando' || pedido.status === 'pronto'
  const accent = accentMap[pedido.status] ?? 'border-l-brand-border-2'
  
  // Pedidos de hoje: cor baseada no status | Pedidos antigos: cinza neutro
  const bgCard = isAntigo 
    ? backgroundAntigoMap 
    : (backgroundHojeMap[pedido.status] ?? 'bg-brand-surface')
  
  const badgeAntigo = badgeAntigoMap[pedido.status] ?? 'bg-gray-100 dark:bg-gray-900/40 text-gray-700 dark:text-gray-400 border border-gray-200 dark:border-gray-800/50'
  const ringAntigo = isAntigo ? (ringAntigoMap[pedido.status] ?? 'ring-2 ring-gray-400/30') : ''

  return (
    <>
      <div className={`${bgCard} rounded-2xl border border-brand-border border-l-4 ${accent} shadow-card flex flex-col transition-all duration-200 ${ringAntigo}`}>

        {/* Badge "Pedido Antigo" */}
        {isAntigo && (
          <div className="px-4 pt-3">
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-semibold ${badgeAntigo}`}>
              <MdAccessTime size={11} />
              Pedido Anterior
            </div>
          </div>
        )}

        {/* Cabeçalho */}
        <div className={`flex items-center justify-between px-4 ${isAntigo ? 'pt-2' : 'pt-4'} pb-3`}>
          <div className="flex items-center gap-3 min-w-0">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-bold text-brand-text text-base truncate">{pedido.nomeCliente}</p>
                <span className="text-xs font-mono font-semibold text-brand-text-3 flex-shrink-0">
                  #{String(pedido.numero).padStart(3, '0')}
                </span>
              </div>
              <p className="text-[11px] text-brand-text-3 flex items-center gap-1 mt-0.5">
                <MdAccessTime size={11} />
                {isAntigo ? formatarDataPedido(pedido.criadoEm) : formatarHora(pedido.criadoEm)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
            <StatusBadge status={pedido.status} />
            {isAtivo && (
              <div className="relative">
                <button
                  onClick={() => setMenuAberto(!menuAberto)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-brand-text-3 hover:text-brand-text hover:bg-brand-bg transition-all"
                >
                  <MdMoreVert size={16} />
                </button>
                {menuAberto && (
                  <div className="absolute right-0 top-8 z-20 bg-brand-surface border border-brand-border rounded-xl shadow-card-hover py-1 w-40 animate-fade-in">
                    <button
                      onClick={() => { setShowPedido(true); setMenuAberto(false) }}
                      className="w-full text-left px-3 py-2 text-xs text-brand-text-2 hover:text-brand-text hover:bg-brand-bg flex items-center gap-2 transition-colors"
                    >
                      <MdVisibility size={14} /> Ver Pedido
                    </button>
                    <button
                      onClick={() => { setShowAdicionarItens(true); setMenuAberto(false) }}
                      className="w-full text-left px-3 py-2 text-xs text-brand-text-2 hover:text-brand-text hover:bg-brand-bg flex items-center gap-2 transition-colors"
                    >
                      <MdAdd size={14} /> Adicionar Itens
                    </button>
                    <button
                      onClick={() => { setShowConfirmCancelar(true); setMenuAberto(false) }}
                      className="w-full text-left px-3 py-2 text-xs text-red-500 hover:text-red-600 hover:bg-red-500/10 flex items-center gap-2 transition-colors"
                    >
                      <MdCancel size={14} /> Cancelar
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Itens */}
        <div className="px-4 pb-3 space-y-1.5">
          {pedido.itens.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center text-xs">
              <span className="text-brand-text-2">
                <span className="font-semibold text-brand-text">{item.quantidade}×</span> {item.nomeProduto}
              </span>
              <span className="text-brand-text-3 flex-shrink-0 ml-2">
                {formatarMoeda(item.quantidade * item.precoUnitario)}
              </span>
            </div>
          ))}
          {pedido.observacoes && (
            <p className="text-[11px] text-amber-600 italic pt-0.5">Obs: {pedido.observacoes}</p>
          )}
        </div>

        {/* Total */}
        <div className="flex justify-between items-center mx-4 py-2.5 border-t border-brand-border mt-auto">
          <span className="text-xs font-medium text-brand-text-3">Total</span>
          <span className="text-sm font-bold text-brand-orange">{formatarMoeda(pedido.total)}</span>
        </div>

        {/* Ações */}
        <div className="px-4 pb-4">
          {pedido.status === 'preparando' && (
            <button 
              onClick={() => marcarPronto(pedido.id)} 
              className="btn-primary w-full py-2.5"
              title="Marcar pedido como pronto"
            >
              <MdDoneAll size={16} /> 
              Marcar Pronto
            </button>
          )}
          
          {pedido.status === 'pronto' && (
            <div className="flex gap-2">
              <button 
                onClick={() => setShowPagamento(true)} 
                className="btn-success flex-1 py-2.5 font-bold tracking-wide"
                title="Finalizar e receber pagamento"
              >
                <MdPayment size={16} /> 
                Finalizar
              </button>
              <button 
                onClick={() => setShowPedido(true)} 
                className="btn-secondary px-3 py-2.5"
                title="Ver detalhes do pedido"
              >
                <MdVisibility size={15} />
              </button>
            </div>
          )}
          
          {!isAtivo && (
            <button 
              onClick={() => setShowPedido(false)} 
              className="btn-secondary w-full py-2.5"
              title="Ver detalhes do pedido"
            >
              <MdVisibility size={15} /> 
              Ver Pedido
            </button>
          )}
        </div>
      </div>

      <ModalPedido isOpen={showPedido} onClose={() => setShowPedido(false)} pedido={pedido} />
      <ModalPagamento isOpen={showPagamento} onClose={() => setShowPagamento(false)} pedido={pedido} />
      <ModalAdicionarItens isOpen={showAdicionarItens} onClose={() => setShowAdicionarItens(false)} pedido={pedido} />
      <ConfirmDialog
        isOpen={showConfirmCancelar}
        title="Cancelar Pedido"
        message={`Cancelar o pedido de "${pedido.nomeCliente}"? Esta ação não pode ser desfeita.`}
        confirmLabel="Cancelar Pedido"
        danger
        onConfirm={() => { cancelarPedido(pedido.id); setShowConfirmCancelar(false) }}
        onCancel={() => setShowConfirmCancelar(false)}
      />
    </>
  )
}
