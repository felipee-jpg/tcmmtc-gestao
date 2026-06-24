import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { formatDate } from './dateUtils'

const brand = {
  title: 'Gestão TCMMTC',
  subtitle: 'Controle de clientes, demandas e projetos audiovisuais',
}

const startDocument = (title) => {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  doc.setFillColor(12, 12, 14)
  doc.rect(0, 0, 210, 26, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(16)
  doc.text(brand.title, 14, 11)
  doc.setFontSize(9)
  doc.setTextColor(210, 210, 210)
  doc.text(brand.subtitle, 14, 17)
  doc.setTextColor(25, 25, 25)
  doc.setFontSize(14)
  doc.text(title, 14, 38)
  doc.setFontSize(9)
  doc.setTextColor(90, 90, 90)
  doc.text(`Gerado em ${new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date())}`, 14, 44)
  return doc
}

const save = (doc, filename) => {
  doc.save(`${filename}-${new Date().toISOString().slice(0, 10)}.pdf`)
}

const sanitizeFilename = (value) => String(value || 'documento').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const generateClientesPdf = (clientes, demandas) => {
  const doc = startDocument('Relatório de clientes')
  autoTable(doc, {
    startY: 52,
    head: [['Nome', 'Empresa', 'Contato', 'Segmento', 'Demandas', 'Cadastro']],
    body: clientes.map((cliente) => [
      cliente.nome,
      cliente.empresa,
      `${cliente.telefone || '-'}\n${cliente.email || '-'}`,
      cliente.segmento || '-',
      demandas.filter((demanda) => demanda.clienteId === cliente.id).length,
      formatDate(cliente.dataCadastro),
    ]),
    styles: { fontSize: 8, cellPadding: 2.5 },
    headStyles: { fillColor: [25, 25, 28], textColor: [255, 255, 255] },
  })
  save(doc, 'clientes-tcmmtc')
}

export const generateDemandasPdf = (demandas, clientes) => {
  const doc = startDocument('Relatório de demandas')
  autoTable(doc, {
    startY: 52,
    head: [['Projeto', 'Cliente', 'Serviço', 'Prazo', 'Status', 'Prioridade']],
    body: demandas.map((demanda) => [
      demanda.titulo,
      clientes.find((cliente) => cliente.id === demanda.clienteId)?.empresa || 'Sem cliente',
      demanda.tipoServico,
      formatDate(demanda.prazo),
      demanda.status,
      demanda.prioridade,
    ]),
    styles: { fontSize: 8, cellPadding: 2.5 },
    headStyles: { fillColor: [25, 25, 28], textColor: [255, 255, 255] },
  })
  save(doc, 'demandas-tcmmtc')
}

export const generateDemandasPorStatusPdf = (demandas) => {
  const doc = startDocument('Demandas por status')
  const grouped = demandas.reduce((acc, demanda) => {
    acc[demanda.status] = (acc[demanda.status] || 0) + 1
    return acc
  }, {})
  autoTable(doc, {
    startY: 52,
    head: [['Status', 'Total']],
    body: Object.entries(grouped),
    styles: { fontSize: 10, cellPadding: 3 },
    headStyles: { fillColor: [25, 25, 28], textColor: [255, 255, 255] },
  })
  save(doc, 'demandas-por-status-tcmmtc')
}

export const generateDemandasPorClientePdf = (clientes, demandas) => {
  const doc = startDocument('Demandas por cliente')
  autoTable(doc, {
    startY: 52,
    head: [['Cliente', 'Empresa', 'Demandas abertas', 'Demandas concluídas', 'Total']],
    body: clientes.map((cliente) => {
      const vinculadas = demandas.filter((demanda) => demanda.clienteId === cliente.id)
      return [
        cliente.nome,
        cliente.empresa,
        vinculadas.filter((demanda) => demanda.status !== 'Concluído' && demanda.status !== 'Cancelado').length,
        vinculadas.filter((demanda) => demanda.status === 'Concluído').length,
        vinculadas.length,
      ]
    }),
    styles: { fontSize: 9, cellPadding: 2.5 },
    headStyles: { fillColor: [25, 25, 28], textColor: [255, 255, 255] },
  })
  save(doc, 'demandas-por-cliente-tcmmtc')
}

export const generateDemandaPdf = (demanda, cliente) => {
  const doc = startDocument(`Projeto: ${demanda.titulo}`)
  autoTable(doc, {
    startY: 52,
    body: [
      ['Cliente', cliente?.empresa || 'Sem cliente vinculado'],
      ['Responsável', cliente?.nome || '-'],
      ['Tipo de serviço', demanda.tipoServico],
      ['Prazo', formatDate(demanda.prazo)],
      ['Status', demanda.status],
      ['Prioridade', demanda.prioridade],
      ['Descrição', demanda.descricao || '-'],
      ['Observações', demanda.observacoes || '-'],
      ['Criada em', formatDate(demanda.dataCriacao)],
      ['Atualizada em', formatDate(demanda.dataAtualizacao)],
    ],
    theme: 'grid',
    styles: { fontSize: 9, cellPadding: 3 },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 42 } },
  })
  save(doc, `demanda-${sanitizeFilename(demanda.titulo)}`)
}

const addContractText = (doc, text, y, options = {}) => {
  const marginX = 16
  const maxWidth = 178
  const lineHeight = options.lineHeight || 5.2
  const lines = doc.splitTextToSize(text, maxWidth)
  let currentY = y

  lines.forEach((line) => {
    if (currentY > 274) {
      doc.addPage()
      currentY = 18
    }
    doc.text(line, marginX, currentY)
    currentY += lineHeight
  })

  return currentY
}

const addContractSection = (doc, title, body, y) => {
  let currentY = y
  if (currentY > 266) {
    doc.addPage()
    currentY = 18
  }

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11)
  doc.setTextColor(20, 20, 20)
  doc.text(title, 16, currentY)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9.5)
  doc.setTextColor(45, 45, 45)
  return addContractText(doc, body, currentY + 7) + 4
}

export const generateContratoAudiovisualPdf = (contract) => {
  const doc = startDocument('Contrato de prestação de serviço audiovisual')
  let y = 54

  autoTable(doc, {
    startY: y,
    body: [
      ['Contratante', contract.contratanteNome || '-'],
      ['CPF/CNPJ', contract.contratanteDocumento || '-'],
      ['Endereço', contract.contratanteEndereco || '-'],
      ['Contato', contract.contratanteContato || '-'],
      ['Contratada', contract.contratadaNome || 'TCMMTC Studio / Criados para Criar'],
      ['CPF/CNPJ da contratada', contract.contratadaDocumento || '-'],
    ],
    theme: 'grid',
    styles: { fontSize: 8.5, cellPadding: 2.5 },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 42 } },
  })

  y = doc.lastAutoTable.finalY + 10
  y = addContractSection(
    doc,
    '1. Objeto do contrato',
    `A CONTRATADA prestará ao CONTRATANTE serviços de ${contract.tipoServico || 'produção audiovisual'} para o projeto "${contract.projetoTitulo || 'Projeto audiovisual'}". O escopo compreende: ${contract.descricaoServico || 'serviços audiovisuais conforme alinhamento entre as partes'}.`,
    y,
  )
  y = addContractSection(
    doc,
    '2. Entregáveis',
    contract.entregaveis || 'Os entregáveis serão definidos conforme briefing aprovado entre as partes antes do início da execução.',
    y,
  )
  y = addContractSection(
    doc,
    '3. Prazos',
    `A execução terá início em ${formatDate(contract.dataInicio)} e previsão de entrega em ${formatDate(contract.dataEntrega)}. Alterações de escopo, atrasos no envio de materiais ou demora nas aprovações poderão impactar o cronograma.`,
    y,
  )
  y = addContractSection(
    doc,
    '4. Valor e pagamento',
    `Pelos serviços contratados, o CONTRATANTE pagará à CONTRATADA o valor total de ${contract.valorTotal || '-'}. A forma de pagamento será: ${contract.formaPagamento || '-'}.`,
    y,
  )
  y = addContractSection(
    doc,
    '5. Revisões e aprovações',
    contract.revisoes || 'As revisões serão realizadas dentro do escopo contratado. Ajustes fora do briefing aprovado poderão gerar novo orçamento.',
    y,
  )
  y = addContractSection(
    doc,
    '6. Responsabilidades do contratante',
    'O CONTRATANTE deverá fornecer informações, referências, materiais, aprovações e acessos necessários para a realização do serviço. Atrasos nesses envios podem alterar prazos de entrega.',
    y,
  )
  y = addContractSection(
    doc,
    '7. Direitos de uso',
    'Após a quitação dos valores acordados, o CONTRATANTE poderá utilizar os materiais finais entregues para divulgação institucional, comercial e digital, respeitando os limites do escopo contratado. Arquivos editáveis, brutos ou projetos abertos não estão inclusos, salvo acordo específico.',
    y,
  )
  y = addContractSection(
    doc,
    '8. Cancelamento',
    'Em caso de cancelamento após o início do projeto, poderão ser cobrados valores proporcionais ao trabalho já executado, reservas realizadas e custos envolvidos até a data da solicitação.',
    y,
  )

  if (contract.observacoes) {
    y = addContractSection(doc, '9. Observações adicionais', contract.observacoes, y)
  }

  y = addContractSection(
    doc,
    contract.observacoes ? '10. Aceite' : '9. Aceite',
    `E, por estarem de acordo, as partes aceitam os termos deste contrato. ${contract.cidade || 'Local'}, ${formatDate(contract.dataContrato)}.`,
    y,
  )

  if (y > 236) {
    doc.addPage()
    y = 36
  } else {
    y += 16
  }

  doc.setDrawColor(70, 70, 70)
  doc.line(24, y, 92, y)
  doc.line(118, y, 186, y)
  doc.setFontSize(9)
  doc.setTextColor(45, 45, 45)
  doc.text(contract.contratanteNome || 'Contratante', 24, y + 7)
  doc.text(contract.contratadaNome || 'TCMMTC Studio / Criados para Criar', 118, y + 7)

  save(doc, `contrato-${sanitizeFilename(contract.projetoTitulo || contract.contratanteNome)}`)
}
