import { formatDate } from '../utils/dateUtils'

function ClienteCard({ cliente, totalDemandas, onEdit, onDelete }) {
  return (
    <article className="entity-card">
      <div className="card-topline">
        <span>{cliente.segmento || 'Sem segmento'}</span>
        <strong>{totalDemandas} demanda(s)</strong>
      </div>
      <h3>{cliente.empresa}</h3>
      <p className="muted">{cliente.nome}</p>
      <div className="info-grid compact">
        <span>WhatsApp: {cliente.telefone || '-'}</span>
        <span>E-mail: {cliente.email || '-'}</span>
        <span>Instagram: {cliente.instagram || '-'}</span>
        <span>Cadastro: {formatDate(cliente.dataCadastro)}</span>
      </div>
      {cliente.observacoes && <p className="note-box">{cliente.observacoes}</p>}
      <div className="card-actions">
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

export default ClienteCard
