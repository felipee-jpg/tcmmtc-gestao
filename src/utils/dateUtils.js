export const formatDate = (dateValue) => {
  if (!dateValue) return 'Sem data'
  const date = new Date(`${dateValue}T12:00:00`)
  return new Intl.DateTimeFormat('pt-BR').format(date)
}

export const todayISO = () => new Date().toISOString().slice(0, 10)

export const getDaysUntil = (dateValue) => {
  if (!dateValue) return null
  const today = new Date()
  const target = new Date(`${dateValue}T12:00:00`)
  today.setHours(12, 0, 0, 0)
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24))
}

export const isOverdue = (demanda) => {
  return demanda.status !== 'Concluído' && demanda.status !== 'Cancelado' && getDaysUntil(demanda.prazo) < 0
}

export const isDueSoon = (demanda) => {
  const days = getDaysUntil(demanda.prazo)
  return demanda.status !== 'Concluído' && demanda.status !== 'Cancelado' && days >= 0 && days <= 7
}

export const sortByDateDesc = (items, field) => {
  return [...items].sort((a, b) => new Date(b[field]) - new Date(a[field]))
}
