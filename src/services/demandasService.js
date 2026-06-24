import { STORAGE_KEYS } from './storageService'
import { todayISO } from '../utils/dateUtils'

const readDemandas = () => JSON.parse(localStorage.getItem(STORAGE_KEYS.demandas) || '[]')
const writeDemandas = (demandas) => localStorage.setItem(STORAGE_KEYS.demandas, JSON.stringify(demandas))

const createId = () => `demanda-${Date.now()}-${globalThis.crypto?.randomUUID?.() || Math.random().toString(16).slice(2)}`

export const getDemandas = () => readDemandas()

export const saveDemanda = (demanda) => {
  const demandas = readDemandas()
  const isEditing = Boolean(demanda.id)
  const nextDemanda = {
    ...demanda,
    id: demanda.id || createId(),
    dataCriacao: demanda.dataCriacao || todayISO(),
    dataAtualizacao: todayISO(),
  }

  const nextDemandas = isEditing
    ? demandas.map((item) => (item.id === demanda.id ? nextDemanda : item))
    : [nextDemanda, ...demandas]

  writeDemandas(nextDemandas)
  return nextDemanda
}

export const updateDemandaStatus = (demandaId, status) => {
  const demandas = readDemandas().map((demanda) =>
    demanda.id === demandaId ? { ...demanda, status, dataAtualizacao: todayISO() } : demanda,
  )
  writeDemandas(demandas)
}

export const deleteDemanda = (demandaId) => {
  writeDemandas(readDemandas().filter((demanda) => demanda.id !== demandaId))
}

export const deleteDemandasByCliente = (clienteId) => {
  writeDemandas(readDemandas().filter((demanda) => demanda.clienteId !== clienteId))
}

export const replaceDemandas = (demandas) => writeDemandas(demandas)
