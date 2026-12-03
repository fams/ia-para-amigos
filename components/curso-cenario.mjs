export const scenario = {
  group: 'Aurora', occurrence: '2026-12-08', dateLabel: 'terça, 08/12/2026',
  question: 'A aula de amanhã mudou de horário?',
  asOf: '07/12/2026 às 16h · Brasília',
  A: { id:'A', group:'Aurora', source:'Agenda Aurora', at:'13h', value:'19h · sala 2' },
  B: { id:'B', group:'Aurora', source:'Aviso da coordenação', at:'14h', value:'Remarcada das 19h para as 20h' },
  C: { id:'C', group:'Horizonte', source:'Aviso da coordenação', at:'15h', value:'Aula cancelada' },
  C2: { id:'C2', group:'Aurora', source:'Aviso da coordenação', at:'15h', value:'Aula cancelada' },
}
export function catalogLookup({group, date}={}) {
  const available = group === scenario.group && date === scenario.occurrence;
  return available ? { state:'ok', records:[scenario.A] } : { state:'empty', records:[] };
}
export const toolStates = {
  ok: ['Sucesso', 'A agenda retornou A: 19h, sala 2. O aviso B é outra fonte.'],
  empty: ['Sem ocorrência', 'Consultei com esses filtros, mas a fonte devolveu zero ocorrências.'],
  denied: ['Sem permissão', 'A consulta não foi executada. A aplicação não autorizou a leitura.'],
  error: ['Fonte indisponível', 'Tentei consultar. A fonte falhou; o status atual continua sem verificação.'],
}
export const endings = {
  B: ['Aviso aplicável', '20h · cite o aviso B', 'A fonte mais recente aplicável à Aurora remarca para 20h. C é de outra turma.'],
  C2: ['Cancelamento confirmado', 'Cancelada · cite o aviso C2', 'C2 é posterior, da coordenação, e refere-se à mesma ocorrência da Aurora.'],
  D: ['Quadro fora do ar', 'Último horário: 20h · status não verificado', 'D indica possível atualização e a fonte oficial falhou. Pare e peça revisão, sem alterar a agenda.'],
}
export const practiceCases = {
  Medicina: {
    task: 'Consulte a data de retorno registrada de DEMO-01. Encaminhe a confirmação à equipe.',
    source: 'Prontuário fictício · DEMO-01',
    excerpt: 'Data de retorno registrada: 15/12/2026.',
    failure: 'A aplicação negou a leitura. O registro não foi consultado.',
    limit: 'Leitura do campo autorizado.',
  },
  Direito: {
    task: 'Localize o que consta sobre a vigência da decisão fictícia A-17 na região Alfa.',
    source: 'Cadastro fictício · região Alfa · decisão A-17',
    excerpt: 'Atualização de 02/12/2026: A-17 substituída por A-23, com vigência a partir de 05/12.',
    failure: 'A busca devolveu apenas a decisão B-17, da região Beta.',
    limit: 'Leitura e encaminhamento para revisão jurídica.',
  },
  Negócios: {
    task: 'Compare o prazo previsto para a conta fictícia Ipê com o prazo no cadastro interno.',
    source: 'Contrato fictício assinado, cláusula 4 · cadastro Ipê',
    excerpt: 'Cláusula 4: 30 dias. Cadastro interno: 45 dias.',
    failure: 'O contrato está indisponível. A consulta ao cadastro ainda retorna 45 dias.',
    limit: 'Consulta e comparação com revisão comercial.',
  },
}
export function demoPatient({id, scope}={}) {
  if (scope !== 'patient:read') return {state:'denied',status:403}
  if (id !== 'DEMO-01') return {state:'empty',status:404}
  return {state:'ok',status:200, field:'data_retorno',value:'2026-12-15',synthetic:true}
}
