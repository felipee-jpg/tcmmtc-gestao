import { initialClientes, initialDemandas } from '../data/initialData'

const PREFIX = 'gestao-tcmmtc'
const VERSION = '1.0.0'
const DEFAULT_PIN_HASH = '1c823fcd2f85a2e688c3be268b88302eb4784a260c1642ecdc046c89c82fa42b'

export const STORAGE_KEYS = {
  clientes: `${PREFIX}:clientes`,
  demandas: `${PREFIX}:demandas`,
  settings: `${PREFIX}:settings`,
}

const readJson = (key, fallback) => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

const writeJson = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

export const getSettings = () => {
  return readJson(STORAGE_KEYS.settings, {
    version: VERSION,
    pinHash: DEFAULT_PIN_HASH,
    demoSeeded: false,
    lastBackupAt: '',
  })
}

export const saveSettings = (settings) => {
  writeJson(STORAGE_KEYS.settings, { ...getSettings(), ...settings, version: VERSION })
}

export const hasPin = () => Boolean(getSettings().pinHash)

export const hashValue = async (value) => {
  const normalized = String(value || '').trim()
  if (!normalized) return ''

  if (window.crypto?.subtle) {
    const data = new TextEncoder().encode(normalized)
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data)
    return Array.from(new Uint8Array(hashBuffer))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('')
  }

  return btoa(unescape(encodeURIComponent(normalized)))
}

export const initializeStorage = () => {
  const settings = getSettings()
  const clientes = readJson(STORAGE_KEYS.clientes, null)
  const demandas = readJson(STORAGE_KEYS.demandas, null)

  if (!settings.demoSeeded && !clientes && !demandas) {
    writeJson(STORAGE_KEYS.clientes, initialClientes)
    writeJson(STORAGE_KEYS.demandas, initialDemandas)
    saveSettings({ demoSeeded: true })
    return
  }

  if (!clientes) writeJson(STORAGE_KEYS.clientes, [])
  if (!demandas) writeJson(STORAGE_KEYS.demandas, [])
}

export const getStorageData = () => ({
  clientes: readJson(STORAGE_KEYS.clientes, []),
  demandas: readJson(STORAGE_KEYS.demandas, []),
  settings: getSettings(),
})

export const exportBackup = () => ({
  app: 'Gestão TCMMTC',
  version: VERSION,
  exportedAt: new Date().toISOString(),
  ...getStorageData(),
})

export const importBackup = (backup) => {
  if (!backup || !Array.isArray(backup.clientes) || !Array.isArray(backup.demandas)) {
    throw new Error('Arquivo de backup inválido.')
  }

  writeJson(STORAGE_KEYS.clientes, backup.clientes)
  writeJson(STORAGE_KEYS.demandas, backup.demandas)
  saveSettings({ ...(backup.settings || {}), demoSeeded: true })
}

export const clearBusinessData = () => {
  writeJson(STORAGE_KEYS.clientes, [])
  writeJson(STORAGE_KEYS.demandas, [])
  saveSettings({ demoSeeded: true })
}

export const clearAllData = () => {
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key))
}

export const downloadJson = (data, filename) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
