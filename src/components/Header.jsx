function Header({ activePage, onLogout, theme, onToggleTheme }) {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">tcmmtc.studio / Criados para Criar</p>
        <h1>{activePage}</h1>
        <p>Controle de clientes, demandas e projetos audiovisuais</p>
      </div>
      <div className="header-actions">
        <button className="button ghost" type="button" onClick={onToggleTheme}>
          {theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
        </button>
        <button className="button ghost" type="button" onClick={onLogout}>
          Bloquear sistema
        </button>
      </div>
    </header>
  )
}

export default Header
