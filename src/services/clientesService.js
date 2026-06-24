import { STORAGE_KEYS } from './storageService'
import { todayISO } from '../utils/dateUtils'

const readClientes = () => JSON.parse(localStorage.getItem(STORAGE_KEYS.clientes) || '[]')
const writeClientes = (clientes) => localStorage.setItem(STORAGE_KEYS.clientes, JSON.stringify(clientes))

const createId = () => `cliente-${Date.now()}-${globalThis.crypto?.randomUUID?.() || Math.random().toString(16).slice(2)}`

export const getClientes = () => readClientes()

export const saveCliente = (cliente) => {
  const clientes = readClientes()
  const isEditing = Boolean(cliente.id)
  const nextCliente = {
    ...cliente,
    id: cliente.id || createId(),
    dataCadastro: cliente.dataCadastro || todayISO(),
  }

  const nextClientes = isEditing
    ? clientes.map((item) => (item.id === cliente.id ? nextCliente : item))
    : [nextCliente, ...clientes]

  writeClientes(nextClientes)
  return nextCliente
}

export const deleteCliente = (clienteId) => {
  writeClientes(readClientes().filter((cliente) => cliente.id !== clienteId))
}

export const replaceClientes = (clientes) => writeClientes(clientes)
