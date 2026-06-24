import { useEffect, useState } from 'react'
import DemandaCard from '../components/DemandaCard'
import DemandaForm from '../components/DemandaForm'
import EmptyState from '../components/EmptyState'
import { demandPriorities, demandStatuses } from '../data/initialData'

function Demandas({
  demandas,
  clientes,
  getCliente,
  onSaveDemanda,
  onDeleteDemanda,
  onStatusChange,
  onPdfDemanda,
  initialEditing,
  onInitialEditingHandled,
}) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('Todos')
  const [priority, setPriority] = useState('Todas')
  const [clientId, setClientId] = useState('Todos')
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    if (!initialEditing) return
    setEditing(initialEditing)
    setShowForm(true)
    onInitialEditingHandled()
  }, [initialEditing, onInitialEditingHandled])

  const filtered = demandas.filter((demanda) => {
    const text = `${demanda.titulo} ${demanda.descricao}`.toLowerCase()
    return (
      text.includes(query.toLowerCase()) &&
      (status === 'Todos' || demanda.status === status) &&
      (priority === 'Todas' || demanda.prioridade === priority) &&
      (clientId === 'Todos' || demanda.clienteId === clientId)
    )
  })

  const handleSave = (demanda) => {
    onSaveDemanda(demanda)
    setEditing(null)
    setShowForm(false)
  }

  return (
    <div className="page-stack">
      <section className="toolbar multi">
        <label className="search-field">
          Buscar demanda
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Título ou descrição" />
        </label>
        <label>
          Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>Todos</option>
            {demandStatuses.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          Prioridade
          <select value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option>Todas</option>
            {demandPriorities.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          Cliente
          <select value={clientId} onChange={(event) => setClientId(event.target.value)}>
            <option>Todos</option>
            {clientes.map((cliente) => (
              <option key={cliente.id} value={cliente.id}>{cliente.empresa}</option>
            ))}
          </select>
        </label>
        <button className="button primary" type="button" onClick={() => { setEditing(null); setShowForm(true) }}>
          Nova demanda
        </button>
      </section>
      {showForm && (
        <DemandaForm
          demanda={editing}
          clientes={clientes}
          onSubmit={handleSave}
          onCancel={() => { setEditing(null); setShowForm(false) }}
        />
      )}
      <section className="cards-grid two">
        {filtered.length ? (
          filtered.map((demanda) => (
            <DemandaCard
              key={demanda.id}
              demanda={demanda}
              cliente={getCliente(demanda.clienteId)}
              onEdit={() => { setEditing(demanda); setShowForm(true) }}
              onDelete={() => onDeleteDemanda(demanda)}
              onStatusChange={onStatusChange}
              onPdf={() => onPdfDemanda(demanda)}
            />
          ))
        ) : (
          <EmptyState title="Nenhuma demanda encontrada" message="Cadastre um projeto ou ajuste os filtros." />
        )}
      </section>
    </div>
  )
}

export default Demandas
