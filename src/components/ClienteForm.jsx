import { useState } from 'react'

const initialForm = {
  nome: '',
  empresa: '',
  telefone: '',
  email: '',
  instagram: '',
  segmento: '',
  observacoes: '',
}

function ClienteForm({ cliente, onSubmit, onCancel }) {
  const [form, setForm] = useState(cliente || initialForm)

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.nome.trim() || !form.empresa.trim()) return
    onSubmit(form)
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-heading">
        <h2>{cliente?.id ? 'Editar cliente' : 'Novo cliente'}</h2>
        <p>Cadastre os dados principais do cliente ou marca atendida.</p>
      </div>
      <div className="form-grid">
        <label>
          Nome do responsável
          <input required value={form.nome} onChange={(event) => updateField('nome', event.target.value)} />
        </label>
        <label>
          Empresa/marca
          <input required value={form.empresa} onChange={(event) => updateField('empresa', event.target.value)} />
        </label>
        <label>
          Telefone/WhatsApp
          <input value={form.telefone} onChange={(event) => updateField('telefone', event.target.value)} />
        </label>
        <label>
          E-mail
          <input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} />
        </label>
        <label>
          Instagram
          <input value={form.instagram} onChange={(event) => updateField('instagram', event.target.value)} />
        </label>
        <label>
          Segmento
          <input value={form.segmento} onChange={(event) => updateField('segmento', event.target.value)} />
        </label>
      </div>
      <label>
        Observações
        <textarea value={form.observacoes} onChange={(event) => updateField('observacoes', event.target.value)} rows="4" />
      </label>
      <div className="form-actions">
        <button className="button primary" type="submit">
          Salvar cliente
        </button>
        <button className="button ghost" type="button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default ClienteForm
