import { useState } from 'react'

function Configuracoes({ version, onChangePin, onExport, onClearAll }) {
  const [currentPin, setCurrentPin] = useState('')
  const [newPin, setNewPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    if (newPin.length < 4) {
      setMessage('O novo PIN precisa ter pelo menos 4 caracteres.')
      return
    }
    if (newPin !== confirmPin) {
      setMessage('A confirmação do novo PIN não confere.')
      return
    }
    const ok = await onChangePin(currentPin, newPin)
    setMessage(ok ? 'PIN alterado com sucesso.' : 'PIN atual inválido.')
    if (ok) {
      setCurrentPin('')
      setNewPin('')
      setConfirmPin('')
    }
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <h2>Alterar PIN/senha</h2>
        <form className="settings-form" onSubmit={handleSubmit}>
          <label>
            PIN atual
            <input type="password" value={currentPin} onChange={(event) => setCurrentPin(event.target.value)} />
          </label>
          <label>
            Novo PIN
            <input type="password" value={newPin} onChange={(event) => setNewPin(event.target.value)} />
          </label>
          <label>
            Confirmar novo PIN
            <input type="password" value={confirmPin} onChange={(event) => setConfirmPin(event.target.value)} />
          </label>
          {message && <p className="alert success">{message}</p>}
          <button className="button primary" type="submit">Alterar PIN</button>
        </form>
      </section>
      <section className="action-grid">
        <button className="action-card" type="button" onClick={onExport}>
          <strong>Backup rápido</strong>
          <span>Exporta imediatamente todos os dados em JSON.</span>
        </button>
        <button className="action-card danger-outline" type="button" onClick={onClearAll}>
          <strong>Limpar todos os dados</strong>
          <span>Remove clientes, demandas, configurações e PIN.</span>
        </button>
      </section>
      <section className="panel system-info">
        <h2>Informações do sistema</h2>
        <p><strong>Nome:</strong> Gestão TCMMTC</p>
        <p><strong>Versão:</strong> {version}</p>
        <p><strong>Identidade:</strong> tcmmtc.studio / Criados para Criar.</p>
      </section>
    </div>
  )
}

export default Configuracoes
