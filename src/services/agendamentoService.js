import { requisitarApi } from './apiService'

// Horários sintéticos do seed do backend só aparecem com ?demonstrativo=true.
// Ligue com EXPO_PUBLIC_MODO_DEMO=true no profile de build para a apresentação.
const MODO_DEMO = process.env.EXPO_PUBLIC_MODO_DEMO === 'true'

// Busca os dados básicos usados para montar as opções de agendamento.
export const listarEspecialidades = () => requisitarApi('/especialidades')
export const listarClinicas = () => requisitarApi('/clinicas')
export const listarExames = () => requisitarApi('/exames')
export const listarProfissionais = () => requisitarApi(`/profissionais${MODO_DEMO ? '?demonstrativo=true' : ''}`)

// Busca horários de consulta conforme a data, a clínica e a especialidade selecionadas.
export function listarDisponibilidades({ data, clinicaId, especialidadeId }) {
  const p = new URLSearchParams({ data, clinicaId: String(clinicaId), especialidadeId: String(especialidadeId) })
  if (MODO_DEMO) p.set('demonstrativo', 'true')
  return requisitarApi(`/disponibilidades?${p}`)
}

// Busca horários disponíveis para um exame na data e clínica selecionadas.
export function listarDisponibilidadesExame({ data, clinicaId, exameId }) {
  const p = new URLSearchParams({ data, clinicaId: String(clinicaId), exameId: String(exameId) })
  return requisitarApi(`/disponibilidades-exame?${p}`)
}

// Cria agendamentos enviando à API o horário escolhido pelo usuário.
export const agendarConsulta = (d) =>
  requisitarApi('/agendamentos', { metodo: 'POST', dados: { disponibilidadeId: d.id } })

export const agendarExame = (d) =>
  requisitarApi('/agendamentos-exame', { metodo: 'POST', dados: { disponibilidadeId: d.id } })

// Lista os agendamentos pertencentes ao usuário autenticado.
export const listarMeusAgendamentos = () => requisitarApi('/agendamentos/me')

// Busca as consultas e acrescenta os dados relacionados de profissional, clínica e especialidade.
export async function listarConsultasComDetalhes() {
  const [ag, prof, cli, esp] = await Promise.all([
    listarMeusAgendamentos(),
    listarProfissionais().catch(() => []),
    listarClinicas().catch(() => []),
    listarEspecialidades().catch(() => []),
  ])
  if (!Array.isArray(ag)) {
    throw new Error('A resposta de consultas da API está inválida.')
  }
  return ag.map((a) => ({
    ...a,
    profissional: prof.find((i) => i.id === a.profissionalId),
    clinica: cli.find((i) => i.id === a.clinicaId),
    especialidade: esp.find((i) => i.id === a.especialidadeId),
  }))
}

// Cancela a consulta identificada pelo ID informado.
export const cancelarConsulta = (id) =>
  requisitarApi(`/agendamentos/${id}/cancelar`, { metodo: 'PATCH' })
