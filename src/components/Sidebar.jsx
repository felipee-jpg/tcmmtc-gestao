const menuItems = ['Dashboard', 'Clientes', 'Demandas', 'Relatórios', 'Contratos', 'Backup', 'Configurações']

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand-block">
        <img className="brand-logo" src="/images/logo-criados-para-criar.jpeg" alt="Criados para Criar" />
        <div>
          <strong>Gestão TCMMTC</strong>
          <small>Criados para Criar</small>
        </div>
      </div>
      <nav className="nav-menu" aria-label="Navegação principal">
        {menuItems.map((item) => (
          <button
            key={item}
            className={activePage === item ? 'active' : ''}
            type="button"
            onClick={() => setActivePage(item)}
          >
            {item}
          </button>
        ))}
      </nav>
      <footer className="sidebar-footer">TCMMTC - todos os direitos reservados</footer>
    </aside>
  )
}

export default Sidebar
