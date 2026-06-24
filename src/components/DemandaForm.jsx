import { useState } from 'react'
import { demandPriorities, demandStatuses, serviceTypes } from '../data/initialData'

const initialForm = {
  clienteId: '',
  titulo: '',
  descricao: '',
  tipoServico: 'Produção audiovisual',
  prazo: '',
  status: 'A fazer',
  prioridade: 'Média',
  observacoes: '',
}

function DemandaForm({ demanda, clientes, onSubmit, onCancel }) {
  const [form, setForm] = useState(demanda || { ...initialForm, clienteId: clientes[0]?.id || '' })

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.titulo.trim() || !form.clienteId || !form.prazo) return
    onSubmit(form)
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-heading">
        <h2>{demanda?.id ? 'Editar demanda' : 'Nova demanda'}</h2>
        <p>Organize prazos, status e prioridades do projeto audiovisual.</p>
      </div>
      <div className="form-grid">
        <label>
          Cliente
          <select required value={form.clienteId} onChange={(event) => updateField('clienteId', event.target.value)}>
            <option value="">Selecione</option>
            {clientes.map((cliente) => (
              <option key={cliente.id} value={cliente.id}>
                {cliente.empresa} - {cliente.nome}
              </option>
            ))}
          </select>
        </label>
        <label>
          Título do projeto
          <input required value={form.titulo} onChange={(event) => updateField('titulo', event.target.value)} />
        </label>
        <label>
          Tipo de serviço
          <select value={form.tipoServico} onChange={(event) => updateField('tipoServico', event.target.value)}>
            {serviceTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <label>
          Prazo
          <input required type="date" value={form.prazo} onChange={(event) => updateField('prazo', event.target.value)} />
        </label>
        <label>
          Status
          <select value={form.status} onChange={(event) => updateField('status', event.target.value)}>
            {demandStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label>
          Prioridade
          <select value={form.prioridade} onChange={(event) => updateField('prioridade', event.target.value)}>
            {demandPriorities.map((priority) => (
              <option key={priority}>{priority}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Descrição
        <textarea value={form.descricao} onChange={(event) => updateField('descricao', event.target.value)} rows="4" />
      </label>
      <label>
        Observações
        <textarea value={form.observacoes} onChange={(event) => updateField('observacoes', event.target.value)} rows="3" />
      </label>
      <div className="form-actions">
        <button className="button primary" type="submit" disabled={!clientes.length}>
          Salvar demanda
        </button>
        <button className="button ghost" type="button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default DemandaForm
