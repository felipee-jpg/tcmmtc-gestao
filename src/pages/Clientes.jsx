import { useState } from 'react'
import ClienteCard from '../components/ClienteCard'
import ClienteForm from '../components/ClienteForm'
import EmptyState from '../components/EmptyState'

function Clientes({ clientes, demandas, onSaveCliente, onDeleteCliente }) {
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const filtered = clientes.filter((cliente) => {
    const text = `${cliente.nome} ${cliente.empresa} ${cliente.segmento}`.toLowerCase()
    return text.includes(query.toLowerCase())
  })

  const handleSave = (cliente) => {
    onSaveCliente(cliente)
    setEditing(null)
    setShowForm(false)
  }

  return (
    <div className="page-stack">
      <section className="toolbar">
        <label className="search-field">
          Buscar cliente
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Nome, empresa ou segmento"
          />
        </label>
        <button className="button primary" type="button" onClick={() => { setEditing(null); setShowForm(true) }}>
          Novo cliente
        </button>
      </section>
      {showForm && (
        <ClienteForm
          cliente={editing}
          onSubmit={handleSave}
          onCancel={() => { setEditing(null); setShowForm(false) }}
        />
      )}
      <section className="cards-grid">
        {filtered.length ? (
          filtered.map((cliente) => (
            <ClienteCard
              key={cliente.id}
              cliente={cliente}
              totalDemandas={demandas.filter((demanda) => demanda.clienteId === cliente.id).length}
              onEdit={() => { setEditing(cliente); setShowForm(true) }}
              onDelete={() => onDeleteCliente(cliente)}
            />
          ))
        ) : (
          <EmptyState title="Nenhum cliente encontrado" message="Cadastre um novo cliente ou ajuste a busca." />
        )}
      </section>
    </div>
  )
}

export default Clientes
