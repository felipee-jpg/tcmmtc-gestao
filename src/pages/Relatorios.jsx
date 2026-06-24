function Relatorios({ clientes, demandas, onClientesPdf, onDemandasPdf, onStatusPdf, onClientePdf, onDemandaPdf }) {
  return (
    <div className="page-stack">
      <section className="panel hero-panel">
        <p className="eyebrow">Relatórios profissionais</p>
        <h2>Gere PDFs para acompanhamento interno, reunião e prestação de contas.</h2>
        <p>Baixe relatórios organizados com visual limpo e profissional.</p>
      </section>
      <section className="report-grid">
        <button className="report-card" type="button" onClick={onClientesPdf}>
          <strong>Lista de clientes</strong>
          <span>{clientes.length} cliente(s) cadastrados</span>
        </button>
        <button className="report-card" type="button" onClick={onDemandasPdf}>
          <strong>Lista de demandas</strong>
          <span>{demandas.length} projeto(s) cadastrados</span>
        </button>
        <button className="report-card" type="button" onClick={onStatusPdf}>
          <strong>Demandas por status</strong>
          <span>Resumo operacional por etapa</span>
        </button>
        <button className="report-card" type="button" onClick={onClientePdf}>
          <strong>Demandas por cliente</strong>
          <span>Volume de trabalho por conta</span>
        </button>
      </section>
      <section className="panel">
        <h2>PDF de demanda específica</h2>
        <div className="select-list">
          {demandas.map((demanda) => (
            <button className="list-row" key={demanda.id} type="button" onClick={() => onDemandaPdf(demanda)}>
              <span>{demanda.titulo}</span>
              <strong>{demanda.status}</strong>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Relatorios
