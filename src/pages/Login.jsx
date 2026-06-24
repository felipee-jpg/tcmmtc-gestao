import { useState } from 'react'

function Login({ hasPinConfigured, onCreatePin, onLogin, message, theme, onToggleTheme }) {
  const [pin, setPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (pin.trim().length < 4) {
      setError('Use um PIN ou senha com pelo menos 4 caracteres.')
      return
    }

    if (!hasPinConfigured && pin !== confirmPin) {
      setError('A confirmação do PIN não confere.')
      return
    }

    const ok = hasPinConfigured ? await onLogin(pin) : await onCreatePin(pin)
    if (!ok) setError('PIN ou senha inválido.')
  }

  return (
    <main className="login-screen">
      <section className="login-card">
        <button className="button ghost login-theme-action" type="button" onClick={onToggleTheme}>
          {theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
        </button>
        <div className="brand-block large">
          <img className="brand-logo" src="/images/logo-criados-para-criar.jpeg" alt="Criados para Criar" />
          <div>
            <strong>Gestão TCMMTC</strong>
            <small>Controle interno de clientes e projetos</small>
          </div>
        </div>
        <div className="login-copy">
          <p className="eyebrow">tcmmtc.studio / Criados para Criar</p>
          <h1>{hasPinConfigured ? 'Acesso' : 'Criar PIN de acesso'}</h1>
          <p>
            {hasPinConfigured
              ? 'Informe o PIN ou senha para liberar o sistema.'
              : 'Na primeira utilização, defina um PIN para proteger o acesso.'}
          </p>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            PIN ou senha
            <input
              autoFocus
              type="password"
              value={pin}
              onChange={(event) => setPin(event.target.value)}
              placeholder="Digite seu PIN"
            />
          </label>
          {!hasPinConfigured && (
            <label>
              Confirmar PIN
              <input
                type="password"
                value={confirmPin}
                onChange={(event) => setConfirmPin(event.target.value)}
                placeholder="Repita o PIN"
              />
            </label>
          )}
          {error && <p className="alert error">{error}</p>}
          {message && <p className="alert success">{message}</p>}
          <button className="button primary full" type="submit">
            {hasPinConfigured ? 'Entrar no sistema' : 'Criar e acessar'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default Login
