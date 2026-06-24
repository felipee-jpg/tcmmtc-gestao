import { useState } from 'react'
import { serviceTypes } from '../data/initialData'
import { todayISO } from '../utils/dateUtils'

const initialContract = {
  contratanteNome: '',
  contratanteDocumento: '',
  contratanteEndereco: '',
  contratanteContato: '',
  contratadaNome: 'TCMMTC Studio / Criados para Criar',
  contratadaDocumento: '',
  projetoTitulo: '',
  tipoServico: 'Produção audiovisual',
  descricaoServico: '',
  entregaveis: '',
  dataInicio: todayISO(),
  dataEntrega: '',
  valorTotal: '',
  formaPagamento: '',
  revisoes: 'Até 2 rodadas de ajustes inclusas.',
  observacoes: '',
  cidade: '',
  dataContrato: todayISO(),
}

function Contratos({ onGenerateContractPdf }) {
  const [form, setForm] = useState(initialContract)

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    onGenerateContractPdf(form)
  }

  const handleReset = () => setForm(initialContract)

  return (
    <div className="page-stack">
      <section className="panel hero-panel">
        <p className="eyebrow">Contratos</p>
        <h2>Gere contratos de serviço audiovisual com dados personalizados.</h2>
        <p>Preencha as informações do cliente, serviço, prazo e pagamento para baixar o PDF do contrato.</p>
      </section>
      <form className="form-card contract-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <h2>Dados do contrato</h2>
          <p>Revise todos os campos antes de gerar o documento final.</p>
        </div>

        <fieldset>
          <legend>Contratante</legend>
          <div className="form-grid">
            <label>
              Nome/empresa do contratante
              <input required value={form.contratanteNome} onChange={(event) => updateField('contratanteNome', event.target.value)} />
            </label>
            <label>
              CPF/CNPJ
              <input value={form.contratanteDocumento} onChange={(event) => updateField('contratanteDocumento', event.target.value)} />
            </label>
            <label>
              Endereço
              <input value={form.contratanteEndereco} onChange={(event) => updateField('contratanteEndereco', event.target.value)} />
            </label>
            <label>
              Contato
              <input value={form.contratanteContato} onChange={(event) => updateField('contratanteContato', event.target.value)} />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Contratada</legend>
          <div className="form-grid">
            <label>
              Nome da empresa/prestador
              <input required value={form.contratadaNome} onChange={(event) => updateField('contratadaNome', event.target.value)} />
            </label>
            <label>
              CPF/CNPJ
              <input value={form.contratadaDocumento} onChange={(event) => updateField('contratadaDocumento', event.target.value)} />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Serviço audiovisual</legend>
          <div className="form-grid">
            <label>
              Título do projeto
              <input required value={form.projetoTitulo} onChange={(event) => updateField('projetoTitulo', event.target.value)} />
            </label>
            <label>
              Tipo de serviço
              <select value={form.tipoServico} onChange={(event) => updateField('tipoServico', event.target.value)}>
                {serviceTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
            <label>
              Data de início
              <input type="date" value={form.dataInicio} onChange={(event) => updateField('dataInicio', event.target.value)} />
            </label>
            <label>
              Data de entrega
              <input type="date" value={form.dataEntrega} onChange={(event) => updateField('dataEntrega', event.target.value)} />
            </label>
          </div>
          <label>
            Descrição do serviço
            <textarea required rows="4" value={form.descricaoServico} onChange={(event) => updateField('descricaoServico', event.target.value)} />
          </label>
          <label>
            Entregáveis
            <textarea rows="4" value={form.entregaveis} onChange={(event) => updateField('entregaveis', event.target.value)} placeholder="Ex.: 1 vídeo final em MP4, cortes verticais, thumbnail, roteiro..." />
          </label>
        </fieldset>

        <fieldset>
          <legend>Valores e condições</legend>
          <div className="form-grid">
            <label>
              Valor total
              <input required value={form.valorTotal} onChange={(event) => updateField('valorTotal', event.target.value)} placeholder="Ex.: R$ 2.500,00" />
            </label>
            <label>
              Forma de pagamento
              <input required value={form.formaPagamento} onChange={(event) => updateField('formaPagamento', event.target.value)} placeholder="Ex.: 50% na assinatura e 50% na entrega" />
            </label>
            <label>
              Cidade
              <input value={form.cidade} onChange={(event) => updateField('cidade', event.target.value)} />
            </label>
            <label>
              Data do contrato
              <input type="date" value={form.dataContrato} onChange={(event) => updateField('dataContrato', event.target.value)} />
            </label>
          </div>
          <label>
            Revisões e ajustes
            <textarea rows="3" value={form.revisoes} onChange={(event) => updateField('revisoes', event.target.value)} />
          </label>
          <label>
            Observações adicionais
            <textarea rows="3" value={form.observacoes} onChange={(event) => updateField('observacoes', event.target.value)} />
          </label>
        </fieldset>

        <div className="form-actions">
          <button className="button primary" type="submit">Gerar PDF do contrato</button>
          <button className="button ghost" type="button" onClick={handleReset}>Limpar formulário</button>
        </div>
      </form>
    </div>
  )
}

export default Contratos
