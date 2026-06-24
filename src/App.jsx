import { useEffect, useState } from 'react'
import './App.css'
import ConfirmModal from './components/ConfirmModal'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Backup from './pages/Backup'
import Clientes from './pages/Clientes'
import Configuracoes from './pages/Configuracoes'
import Contratos from './pages/Contratos'
import Dashboard from './pages/Dashboard'
import Demandas from './pages/Demandas'
import Login from './pages/Login'
import Relatorios from './pages/Relatorios'
import { deleteCliente, getClientes, saveCliente } from './services/clientesService'
import {
  deleteDemanda,
  deleteDemandasByCliente,
  getDemandas,
  saveDemanda,
  updateDemandaStatus,
} from './services/demandasService'
import {
  clearAllData,
  clearBusinessData,
  downloadJson,
  exportBackup,
  getSettings,
  hasPin,
  hashValue,
  importBackup,
  initializeStorage,
  saveSettings,
} from './services/storageService'

const APP_VERSION = '1.0.0'
const THEME_KEY = 'gestao-tcmmtc:theme'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [clientes, setClientes] = useState([])
  const [demandas, setDemandas] = useState([])
  const [loggedIn, setLoggedIn] = useState(false)
  const [pinConfigured, setPinConfigured] = useState(false)
  const [notice, setNotice] = useState('')
  const [confirm, setConfirm] = useState(null)
  const [demandaToEdit, setDemandaToEdit] = useState(null)
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'light')

  const refreshData = () => {
    setClientes(getClientes())
    setDemandas(getDemandas())
    setPinConfigured(hasPin())
  }

  useEffect(() => {
    initializeStorage()
    refreshData()
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const notify = (message) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 3600)
  }

  const getCliente = (clienteId) => clientes.find((cliente) => cliente.id === clienteId)

  const handleCreatePin = async (pin) => {
    saveSettings({ pinHash: await hashValue(pin) })
    setLoggedIn(true)
    refreshData()
    return true
  }

  const handleLogin = async (pin) => {
    const ok = getSettings().pinHash === (await hashValue(pin))
    if (ok) setLoggedIn(true)
    return ok
  }

  const handleChangePin = async (currentPin, newPin) => {
    const settings = getSettings()
    const ok = settings.pinHash === (await hashValue(currentPin))
    if (!ok) return false
    saveSettings({ pinHash: await hashValue(newPin) })
    refreshData()
    return true
  }

  const handleSaveCliente = (cliente) => {
    saveCliente(cliente)
    refreshData()
    notify('Cliente salvo com sucesso.')
  }

  const requestDeleteCliente = (cliente) => {
    setConfirm({
      title: 'Excluir cliente?',
      message: `Isso também remove as demandas vinculadas a ${cliente.empresa}. Esta ação não pode ser desfeita.`,
      confirmLabel: 'Excluir cliente',
      onConfirm: () => {
        deleteCliente(cliente.id)
        deleteDemandasByCliente(cliente.id)
        refreshData()
        setConfirm(null)
        notify('Cliente e demandas vinculadas foram excluídos.')
      },
    })
  }

  const handleSaveDemanda = (demanda) => {
    saveDemanda(demanda)
    refreshData()
    notify('Demanda salva com sucesso.')
  }

  const requestDeleteDemanda = (demanda) => {
    setConfirm({
      title: 'Excluir demanda?',
      message: `A demanda "${demanda.titulo}" será removida definitivamente.`,
      confirmLabel: 'Excluir demanda',
      onConfirm: () => {
        deleteDemanda(demanda.id)
        refreshData()
        setConfirm(null)
        notify('Demanda excluída com sucesso.')
      },
    })
  }

  const handleStatusChange = (demandaId, status) => {
    updateDemandaStatus(demandaId, status)
    refreshData()
    notify('Status atualizado.')
  }

  const handleExportBackup = () => {
    const backup = exportBackup()
    downloadJson(backup, `backup-gestao-tcmmtc-${new Date().toISOString().slice(0, 10)}.json`)
    saveSettings({ lastBackupAt: new Date().toISOString() })
    notify('Backup exportado em JSON.')
  }

  const handleImportBackup = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const shouldImport = window.confirm('Importar este backup substituirá os dados atuais. Deseja continuar?')
    if (!shouldImport) {
      event.target.value = ''
      return
    }

    try {
      const backup = JSON.parse(await file.text())
      importBackup(backup)
      refreshData()
      notify('Backup importado com sucesso.')
    } catch (error) {
      notify(error.message || 'Não foi possível importar o backup.')
    } finally {
      event.target.value = ''
    }
  }

  const requestClearBusinessData = () => {
    setConfirm({
      title: 'Limpar clientes e demandas?',
      message: 'Todos os clientes e demandas serão removidos, mas o PIN será mantido.',
      confirmLabel: 'Limpar dados',
      onConfirm: () => {
        clearBusinessData()
        refreshData()
        setConfirm(null)
        notify('Clientes e demandas removidos.')
      },
    })
  }

  const requestClearAllData = () => {
    setConfirm({
      title: 'Limpar todos os dados?',
      message: 'Clientes, demandas, configurações e PIN serão removidos. O sistema voltará para a tela de criação de PIN.',
      confirmLabel: 'Limpar tudo',
      onConfirm: () => {
        clearAllData()
        setLoggedIn(false)
        setConfirm(null)
        setNotice('Dados apagados. Crie um novo PIN para acessar novamente.')
        initializeStorage()
        refreshData()
      },
    })
  }

  const handleClientesPdf = async () => {
    const { generateClientesPdf } = await import('./utils/pdfUtils')
    generateClientesPdf(clientes, demandas)
  }

  const handleDemandasPdf = async () => {
    const { generateDemandasPdf } = await import('./utils/pdfUtils')
    generateDemandasPdf(demandas, clientes)
  }

  const handleStatusPdf = async () => {
    const { generateDemandasPorStatusPdf } = await import('./utils/pdfUtils')
    generateDemandasPorStatusPdf(demandas)
  }

  const handleClientePdf = async () => {
    const { generateDemandasPorClientePdf } = await import('./utils/pdfUtils')
    generateDemandasPorClientePdf(clientes, demandas)
  }

  const handleDemandaPdf = async (demanda) => {
    const { generateDemandaPdf } = await import('./utils/pdfUtils')
    generateDemandaPdf(demanda, getCliente(demanda.clienteId))
  }

  const handleContractPdf = async (contract) => {
    const { generateContratoAudiovisualPdf } = await import('./utils/pdfUtils')
    generateContratoAudiovisualPdf(contract)
    notify('Contrato gerado em PDF.')
  }

  const renderPage = () => {
    const sharedDemandProps = {
      demandas,
      clientes,
      getCliente,
      onSaveDemanda: handleSaveDemanda,
      onDeleteDemanda: requestDeleteDemanda,
      onStatusChange: handleStatusChange,
      onPdfDemanda: handleDemandaPdf,
      initialEditing: demandaToEdit,
      onInitialEditingHandled: () => setDemandaToEdit(null),
    }

    switch (activePage) {
      case 'Clientes':
        return (
          <Clientes
            clientes={clientes}
            demandas={demandas}
            onSaveCliente={handleSaveCliente}
            onDeleteCliente={requestDeleteCliente}
          />
        )
      case 'Demandas':
        return <Demandas {...sharedDemandProps} />
      case 'Relatórios':
        return (
          <Relatorios
            clientes={clientes}
            demandas={demandas}
            onClientesPdf={handleClientesPdf}
            onDemandasPdf={handleDemandasPdf}
            onStatusPdf={handleStatusPdf}
            onClientePdf={handleClientePdf}
            onDemandaPdf={handleDemandaPdf}
          />
        )
      case 'Contratos':
        return <Contratos onGenerateContractPdf={handleContractPdf} />
      case 'Backup':
        return <Backup onExport={handleExportBackup} onImport={handleImportBackup} onClearBusinessData={requestClearBusinessData} />
      case 'Configurações':
        return (
          <Configuracoes
            version={APP_VERSION}
            onChangePin={handleChangePin}
            onExport={handleExportBackup}
            onClearAll={requestClearAllData}
          />
        )
      default:
        return (
          <Dashboard
            clientes={clientes}
            demandas={demandas}
            getCliente={getCliente}
            onEditDemanda={(demanda) => {
              setDemandaToEdit(demanda)
              setActivePage('Demandas')
            }}
            onDeleteDemanda={requestDeleteDemanda}
            onStatusChange={handleStatusChange}
            onPdfDemanda={handleDemandaPdf}
          />
        )
    }
  }

  if (!loggedIn) {
    return (
      <Login
        hasPinConfigured={pinConfigured}
        onCreatePin={handleCreatePin}
        onLogin={handleLogin}
        message={notice}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      />
    )
  }

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">
        <Header
          activePage={activePage}
          onLogout={() => setLoggedIn(false)}
          theme={theme}
          onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        />
        {notice && <p className="toast">{notice}</p>}
        {renderPage()}
      </main>
      {confirm && (
        <ConfirmModal
          title={confirm.title}
          message={confirm.message}
          confirmLabel={confirm.confirmLabel}
          onConfirm={confirm.onConfirm}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  )
}

export default App
