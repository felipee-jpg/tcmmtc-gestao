import DemandaCard from '../components/DemandaCard'
import EmptyState from '../components/EmptyState'
import StatCard from '../components/StatCard'
import { isDueSoon, isOverdue, sortByDateDesc } from '../utils/dateUtils'

function Dashboard({ clientes, demandas, getCliente, onEditDemanda, onDeleteDemanda, onStatusChange, onPdfDemanda }) {
  const stats = {
    todo: demandas.filter((demanda) => demanda.status === 'A fazer').length,
    doing: demandas.filter((demanda) => demanda.status === 'Em andamento').length,
    review: demandas.filter((demanda) => demanda.status === 'Em revisão').length,
    done: demandas.filter((demanda) => demanda.status === 'Concluído').length,
    overdue: demandas.filter(isOverdue).length,
    dueSoon: demandas.filter(isDueSoon).length,
  }

  const latest = sortByDateDesc(demandas, 'dataCriacao').slice(0, 3)
  const highPriority = demandas.filter((demanda) => demanda.prioridade === 'Alta' && demanda.status !== 'Concluído').slice(0, 3)
  const dueSoon = demandas.filter(isDueSoon).slice(0, 3)

  const renderDemandList = (items, emptyTitle) => (
    <div className="mini-list">
      {items.length ? (
        items.map((demanda) => (
          <DemandaCard
            key={demanda.id}
            demanda={demanda}
            cliente={getCliente(demanda.clienteId)}
            onEdit={() => onEditDemanda(demanda)}
            onDelete={() => onDeleteDemanda(demanda)}
            onStatusChange={onStatusChange}
            onPdf={() => onPdfDemanda(demanda)}
          />
        ))
      ) : (
        <EmptyState title={emptyTitle} message="Quando houver registros, eles aparecerão aqui." />
      )}
    </div>
  )

  return (
    <div className="page-stack">
      <section className="stats-grid">
        <StatCard label="Total de clientes" value={clientes.length} />
        <StatCard label="Total de demandas" value={demandas.length} />
        <StatCard label="A fazer" value={stats.todo} />
        <StatCard label="Em andamento" value={stats.doing} tone="info" />
        <StatCard label="Em revisão" value={stats.review} tone="warning" />
        <StatCard label="Concluídas" value={stats.done} tone="success" />
        <StatCard label="Atrasadas" value={stats.overdue} tone="danger" />
        <StatCard label="Próximas do prazo" value={stats.dueSoon} tone="gold" />
      </section>
      <section className="dashboard-columns">
        <div>
          <h2>Últimas demandas</h2>
          {renderDemandList(latest, 'Nenhuma demanda cadastrada')}
        </div>
        <div>
          <h2>Alta prioridade</h2>
          {renderDemandList(highPriority, 'Sem demandas de alta prioridade')}
        </div>
        <div>
          <h2>Próximas do vencimento</h2>
          {renderDemandList(dueSoon, 'Sem prazos próximos')}
        </div>
      </section>
    </div>
  )
}

export default Dashboard
