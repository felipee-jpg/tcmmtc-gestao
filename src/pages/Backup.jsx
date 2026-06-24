function Backup({ onExport, onImport, onClearBusinessData }) {
  return (
    <div className="page-stack">
      <section className="panel hero-panel">
        <p className="eyebrow">Backup</p>
        <h2>Proteja as informações exportando cópias em JSON periodicamente.</h2>
        <p>Exporte cópias de segurança para manter as informações organizadas e recuperáveis.</p>
        <p className="backup-recommendation">Recomendação: exporte backups periodicamente para manter cópias de segurança dos registros.</p>
      </section>
      <section className="action-grid">
        <button className="action-card" type="button" onClick={onExport}>
          <strong>Exportar backup</strong>
          <span>Baixa um arquivo JSON com clientes, demandas e configurações.</span>
        </button>
        <label className="action-card file-card">
          <strong>Importar backup</strong>
          <span>Restaura um arquivo JSON salvo anteriormente. Confirme antes de substituir.</span>
          <input type="file" accept="application/json" onChange={onImport} />
        </label>
        <button className="action-card danger-outline" type="button" onClick={onClearBusinessData}>
          <strong>Limpar dados</strong>
          <span>Remove clientes e demandas cadastrados, mantendo o PIN.</span>
        </button>
      </section>
    </div>
  )
}

export default Backup
