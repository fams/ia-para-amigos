import { catalogLookup, endings, scenario } from './curso-cenario.mjs'

export const auroraRuns = {
  confirmed: { label: 'Quadro confirma 20h' },
  cancelled: { label: 'Cancelamento oficial', announcement: 'C2' },
  unavailable: { label: 'Quadro fora do ar', offline: true },
  aligned: { label: 'Agenda já atualizada', agendaUpdated: true },
  denied: { label: 'Sem acesso ao quadro', denyBoard: true },
  limit: { label: 'Apenas uma consulta', budget: 1 },
}

export function runAuroraAgent(runId) {
  const options = auroraRuns[runId]
  const history = []
  let calls = 0
  const budget = options.budget ?? 2
  const query = { group: scenario.group, date: scenario.occurrence }
  const agenda = options.agendaUpdated ? '20h · sala 2' : catalogLookup(query).records[0].value
  calls++
  history.push({
    proposal: 'Consultar a agenda',
    policy: 'Leitura permitida · 1 consulta usada',
    observation: `A agenda devolve ${agenda}. O aviso B registra a mudança para 20h.`,
  })

  function finish(key, reason) {
    return { history, calls, budget, reply: endings[key][1], reason }
  }

  // A política de decisão lê o retorno anterior antes de propor a próxima ação.
  if (agenda.startsWith('20h ·')) {
    return finish('B', 'Agenda e aviso B coincidem no horário. Pare com uma consulta e cite as duas fontes.')
  }
  const proposal = 'Consultar o quadro oficial porque as fontes divergem'
  if (options.denyBoard || calls >= budget) {
    const policy = options.denyBoard ? 'Bloqueada por falta de permissão' : 'Bloqueada pelo limite de consultas'
    history.push({ proposal, policy, observation: 'O quadro ficou sem consulta.' })
    return finish('D', `${policy}. Cite B como a última fonte verificada e peça revisão à coordenação.`)
  }

  calls++
  const key = options.offline ? 'D' : options.announcement ?? 'B'
  const observation = {
    B: 'O quadro confirma o aviso B para a Aurora.',
    C2: 'O quadro retorna C2: cancelamento da Aurora para a mesma data.',
    D: 'O quadro está indisponível. O horário atual continua sem confirmação.',
  }[key]
  history.push({ proposal, policy: 'Leitura permitida · 2 consultas usadas', observation })
  return finish(key, endings[key][2])
}
