import { demandStatuses } from '../data/initialData'
import { formatDate, getDaysUntil, isDueSoon, isOverdue } from '../utils/dateUtils'

function DemandaCard({ demanda, cliente, onEdit, onDelete, onStatusChange, onPdf }) {
  const overdue = isOverdue(demanda)
  const dueSoon = isDueSoon(demanda)
  const days = getDaysUntil(demanda.prazo)

  return (
    <article className={`entity-card demanda-card ${overdue ? 'overdue' : ''} ${dueSoon ? 'due-soon' : ''}`}>
      <div className="card-topline">
        <span>{cliente?.empresa || 'Sem cliente'}</span>
        <strong className={`priority ${demanda.prioridade.toLowerCase()}`}>{demanda.prioridade}</strong>
      </div>
      <h3>{demanda.titulo}</h3>
      <p className="muted">{demanda.tipoServico}</p>
      <p>{demanda.descricao || 'Sem descrição detalhada.'}</p>
      <div className="status-row">
        <span className={`status ${demanda.status.toLowerCase().replaceAll(' ', '-')}`}>{demanda.status}</span>
        <span className={overdue ? 'deadline danger-text' : dueSoon ? 'deadline warn-text' : 'deadline'}>
          Prazo: {formatDate(demanda.prazo)} {days !== null && `(${days} dia(s))`}
        </span>
      </div>
      <label className="inline-label">
        Alterar status
        <select value={demanda.status} onChange={(event) => onStatusChange(demanda.id, event.target.value)}>
          {demandStatuses.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </label>
      {demanda.observacoes && <p className="note-box">{demanda.observacoes}</p>}
      <div className="card-actions">
        <button className="button small" type="button" onClick={onPdf}>
          PDF
        </button>
        <button className="button small" type="button" onClick={onEdit}>
          Editar
        </button>
        <button className="button small danger" type="button" onClick={onDelete}>
          Excluir
        </button>
      </div>
    </article>
  )
}

export default DemandaCard
