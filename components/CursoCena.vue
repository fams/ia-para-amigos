<script setup>
import { computed, ref, watch } from 'vue'
import AuroraAgentLab from './AuroraAgentLab.vue'
import { scenes } from './curso-cenas.mjs'
import { scenario as a, toolStates, endings, catalogLookup, demoPatient, practiceCases } from './curso-cenario.mjs'

const props = defineProps({ id:{type:String,required:true} })
const scene = computed(()=>scenes[props.id])
const phase=ref(0), answer=ref(false), choice=ref(''), verdict=ref('')
const catalogPhase=ref(0), catalogSelection=ref('Aurora'), catalog=ref(null), patient=ref(null)
const integrationPlatform = ref('chatgpt')
const mcpStage = computed(() => props.id === 'MCP-02' ? catalogPhase.value : phase.value)
function reset() {phase.value=0;answer.value=false;choice.value='';verdict.value='';catalogPhase.value=0;catalogSelection.value='Aurora';catalog.value=null;patient.value=null;integrationPlatform.value='chatgpt'}
watch(()=>props.id,reset)
function openStage(){phase.value=Math.min(scene.value.steps.length-1,phase.value+1)}
function startRag(mode) {
  choice.value = mode
  phase.value = 1
}
const ragSteps = computed(() => [
  ['Acionar a busca', choice.value === 'model' ? 'O LLM pede. A aplicação executa.' : 'A aplicação inicia com a pergunta.'],
  ['Recuperar o trecho', 'A busca devolve o texto e a fonte.'],
  ['Enviar ao LLM', 'Entram a pergunta e o trecho.'],
  ['Responder com fonte', 'O modelo escreve a resposta.'],
])
const ragRunMessage = computed(() => choice.value === 'model' && phase.value === 1
  ? 'O LLM pede para buscar o aviso da Aurora. A aplicação valida a chamada e consulta o acervo.'
  : scene.value.steps[phase.value])
function callCatalog(){catalog.value=catalogLookup({group:catalogSelection.value,date:a.occurrence});catalogPhase.value=2;}
function checkRag(id){
 choice.value=id
 verdict.value=({ B:'A aula da Aurora foi remarcada para 20h, segundo o aviso B.', C:'O aviso C é da turma Horizonte. Ainda não dá para confirmar se a aula da Aurora mudou.', empty:'Não encontrei fonte aplicável. Não posso confirmar mudança nem cancelamento.' })[id]
}
function runPatient(state){
 choice.value=state;
 patient.value=demoPatient({id:state==='missing'?'DEMO-99':'DEMO-01',scope:state==='denied'?'none':'patient:read'})
}
const refs = {
 'RAG-01':['Stanford CS224G · contexto','https://web.stanford.edu/class/cs224g/lectures/CS%20224G%202026%20Lecture%205%20-%20Context%20Engineering.pdf#page=18'],
 'RAG-02':['Avisos sintéticos · texto integral',import.meta.env.BASE_URL+'data/aviso-aula.md'],
 'RAG-03':['Stanford CS224G · recuperação e contexto','https://web.stanford.edu/class/cs224g/lectures/CS%20224G%202026%20Lecture%206%20-%20More%20Context%20Engineering.pdf#page=10'],
 'RAG-04':['Aviso B · texto da fonte',import.meta.env.BASE_URL+'data/aviso-aula.md#aviso-b'],
 'TOOL-02':['Stanford CS224G · execução de ferramentas','https://web.stanford.edu/class/cs224g/lectures/CS%20224G%202026%20Lecture%206%20-%20More%20Context%20Engineering.pdf#page=11'],
 'MCP-01':['Stanford CS329T · conexão MCP','https://web.stanford.edu/class/cs329t/slides/ishita-mcp.pdf'],
 'MCP-02':['Stanford Law · conhecer o catálogo','https://ailearninghub.law.stanford.edu/mcp-without-the-mystery/meet-mcp/'],
 'SKILL-01':['Abrir modelo de skill e testes',import.meta.env.BASE_URL+'oficina-skills/#escrever'],
 'MCP-03':['Abrir guia e ensaio local',import.meta.env.BASE_URL+'oficina-skills/#conectar'],
 'AG-03':['Exemplo de harness · Addy Osmani, O’Reilly','https://www.oreilly.com/radar/agent-harness-engineering/#what-is-a-harness-really'],
 'PRAT-04':['Baixar notebook Jupyter',import.meta.env.BASE_URL+'oficina-agentes/aurora.ipynb'],
}
const names=['Prever o próximo token','Buscar um aviso (RAG)','Usar ferramenta de leitura','Orquestrar e conferir o conflito']
const practiceBlocks = {
 'RAG-01': '6 min · Conferir o aviso',
 'TOOL-01': '8 min · Consultar a agenda',
 'AG-01': '15 min · Acompanhar o agente',
 'PRAT-01': '20 min · Montar e testar em dupla',
 'PRAT-03': '8 min · Revisar em dupla',
}
const nextChecks = {
 'Citar a agenda': 'O registro das 13h mostra 19h, mas o aviso das 14h informa 20h. O conflito continua.',
 'Consultar o quadro oficial': 'O quadro oficial está fora do ar. Escrevam uma frase que separe o último horário verificado do status atual.',
 'Declarar cancelamento': 'O aviso de cancelamento é de Horizonte. Ainda falta confirmar o status da Aurora.',
}
const practiceCase = computed(() => practiceCases[choice.value || 'Medicina'])
function selectPracticeCase(name) {
  choice.value = name
  phase.value = 0
}
</script>

<template>
  <section v-if="scene" class="curso" :class="'scene-'+scene.visual" :data-scene-id="scene.id">
    <header><span class="code">{{ scene.id }}</span><span v-if="practiceBlocks[id]" class="practice-time">{{ practiceBlocks[id] }}</span><h1>{{ scene.title }}</h1><p>{{ scene.lead }}</p></header>
    <div class="demo" :data-visual="scene.visual">
      <template v-if="scene.visual==='chat'||scene.visual==='oneshot'">
        <div class="chat-demo"><div class="bar">● &nbsp; Conversa de demonstração <small>{{ a.asOf }}</small></div>
          <div v-for="(s,i) in scene.steps" v-show="i<=phase" :key="s" class="bubble" :class="{reply:i===2}"><small>{{ i===2?'Chat · resposta ilustrativa':i===1?'Pessoa · contexto ou exemplo':'Pessoa' }}</small>{{s}}</div>
        </div>
      </template>
      <template v-else-if="scene.visual==='rag-flow'">
        <p class="rag-question"><b>{{ a.group }}</b> · {{ a.question }}</p>
        <div class="actions" aria-label="Quem aciona a busca">
          <button :aria-pressed="choice==='application'" @click="startRag('application')">Aplicação inicia a busca</button>
          <button :aria-pressed="choice==='model'" @click="startRag('model')">LLM pede a busca</button>
        </div>
        <ol class="rag-steps" aria-label="Etapas da busca com geração">
          <li v-for="([title,detail], i) in ragSteps" :key="title" :aria-current="phase===i+1?'step':undefined">
            <b>{{ title }}</b><span>{{ detail }}</span>
          </li>
        </ol>
        <p class="output rag-run-output" role="status">{{ragRunMessage}}</p>
      </template>
      <template v-else-if="scene.visual==='chunks'">
        <div class="cards-visual">
          <article class="card report">
            <small>DOCUMENTO</small><b>Aviso B da coordenação</b>
            <p>{{a.B.group}} · {{a.dateLabel}} · {{a.B.at}}</p><strong>{{a.B.value}}</strong>
          </article>
          <span class="arrow" aria-hidden="true">→</span>
          <article class="card good">
            <small>CHUNK PRONTO PARA A BUSCA</small><b>{{a.B.group}} · {{a.dateLabel}}</b>
            <p>{{a.B.value}}.</p><strong>Aviso B da coordenação · {{a.B.at}}</strong>
          </article>
        </div>
        <div v-if="phase>0" class="card bad rag-bad-chunk">
          <small>SE O CORTE PERDER O CABEÇALHO</small>
          <p>“Remarcada para 20h.” <b>Qual turma? Qual data?</b></p>
        </div>
      </template>
      <template v-else-if="scene.visual==='map'">
        <div class="rag-index"><b>Antes da pergunta</b><span>O índice guarda o vetor, o texto e a fonte de cada trecho.</span></div>
        <svg class="search-map" width="650" height="214" viewBox="0 0 650 214" role="img" aria-label="Mapa ilustrativo: pergunta próxima dos avisos B e C; semelhança não comprova pertinência.">
          <rect x="9" y="9" width="632" height="196" rx="10" fill="#f4f7fa" stroke="#a9b8c6"/><path d="M70 174 H590 M70 174 V35" stroke="#889bb0"/>
          <circle cx="335" cy="80" r="10" fill="#086d53"/><text x="351" y="85">B · Aurora, remarcada</text>
          <circle cx="460" cy="130" r="10" fill="#9b4432"/><text x="475" y="135">C · Horizonte</text>
          <circle cx="155" cy="139" r="6" fill="#8595a5"/><text x="170" y="145">Aviso distante</text>
          <g v-show="phase>=1"><path d="M390 105 L335 80 M390 105 L460 130" stroke="#254e86" stroke-width="2" stroke-dasharray="5 5"/><circle cx="390" cy="105" r="8" fill="#254e86"/><text x="404" y="107">?</text></g>
          <text x="75" y="196">Projeção ilustrativa · não é ranking calculado</text>
        </svg>
        <p v-if="phase>=1" class="output">{{phase===1 ? 'A busca compara o vetor da pergunta com os vetores do índice.' : 'A busca devolve os textos de B e C com suas fontes. Agora confira a turma e a data.'}}</p>
      </template>
      <template v-else-if="scene.visual==='rag-check'||scene.visual==='conflict'||scene.visual==='tool-source'">
        <div class="cards-visual evidence">
          <article v-for="(item,i) in (scene.visual==='rag-check'?[a.B,a.C]:scene.visual==='conflict'?[a.A,a.B,a.C]:[a.B,a.A])" :key="item.id" v-show="i===0||i<=phase" class="card" :class="item.group==='Horizonte'?'bad':'good'"><small>FONTE {{item.id}} · {{item.at}}</small><b>{{item.group}} · 08/12</b><p>{{item.source}}</p><strong>{{item.value}}</strong></article>
        </div>
        <div v-if="scene.visual==='rag-check'&&phase>0" class="actions state">
          <button :aria-pressed="choice==='B'" @click="checkRag('B')">Citar aviso B</button>
          <button :aria-pressed="choice==='C'" @click="checkRag('C')">Citar aviso C</button>
          <button :aria-pressed="choice==='empty'" @click="checkRag('empty')">Sem fonte aplicável</button>
        </div>
        <div v-else-if="scene.visual==='conflict'&&phase===2" class="actions state">
          <button v-for="(_, action) in nextChecks" :key="action" :aria-pressed="choice===action" @click="choice=action">{{ action }}</button>
        </div>
        <div v-else-if="scene.visual==='tool-source'&&phase>=1" class="output">Conector demonstrativo · somente leitura · nenhuma agenda real.</div>
        <p v-if="scene.visual==='conflict'&&choice" class="output" role="status">{{nextChecks[choice]}}</p>
        <div v-if="scene.visual==='rag-check' && choice==='B'" class="rag-context">
          <b>Entrada do LLM</b>
          <span>{{a.question}} + “{{a.B.value}}” · {{a.B.group}} · {{a.dateLabel}} · aviso B</span>
        </div>
        <p v-if="verdict" class="output rag-output" role="status"><b v-if="choice!=='C'">Resposta do LLM · </b>{{verdict}}</p>
      </template>
      <template v-else-if="scene.visual==='tool-states'||scene.visual==='end-states'">
        <div class="state-grid"><button v-for="(entry,key) in (scene.visual==='tool-states'?toolStates:endings)" :key="key" :aria-pressed="choice===key" @click="choice=key">{{entry[0]}}</button></div>
        <article v-if="choice" class="card result" role="status"><small>{{scene.visual==='tool-states'?'RETORNO DA FERRAMENTA':'DECISÃO E RASTRO'}}</small><b>{{(scene.visual==='tool-states'?toolStates:endings)[choice][1]}}</b><p v-if="scene.visual==='end-states'">{{endings[choice][2]}}</p></article>
        <p v-else class="output">Escolha um caso. Na demonstração, cada execução começa com a mesma pergunta.</p>
      </template>
      <template v-else-if="scene.visual==='mcp-arch'||scene.visual==='mcp-run'">
        <div class="mcp-architecture" :data-stage="mcpStage">
          <span>Pessoa</span><span aria-hidden="true">→</span>
          <div class="mcp-host"><b>Host · aplicação de chat</b><span>Cliente MCP</span></div>
          <div class="mcp-wire"><small>MCP</small><b aria-label="troca nos dois sentidos">⇄</b></div>
          <b class="mcp-server">Servidor MCP</b><span aria-hidden="true">⇄</span>
          <span class="mcp-service">Agenda fictícia</span>
        </div>
        <template v-if="scene.visual==='mcp-run'">
          <div class="actions state"><button @click="catalogPhase=1;catalog=null">1 · Descobrir ferramentas</button>
          <label v-if="catalogPhase>=1">Turma <select v-model="catalogSelection" @change="catalog=null;catalogPhase=1"><option>Aurora</option><option>Sem correspondência</option></select></label>
          <button v-if="catalogPhase>=1" @click="callCatalog">2 · Chamar consulta</button></div>
          <p v-if="catalogPhase>=1" class="output">{{catalog ? 'Chamada e retorno' : 'Descoberta no servidor'}} · <b>consultar_agenda(turma, ocorrência)</b></p>
          <p v-if="catalog" class="output" data-catalog-output role="status">{{ catalog.records.length ? 'A · Agenda Aurora · 08/12 · '+catalog.records[0].value : 'Nenhuma ocorrência encontrada para esta consulta.' }}</p>
          <small>Simulação local · somente leitura</small>
        </template>
        <template v-else>
          <p v-show="phase>=1" class="output">{{scene.steps[phase]}}</p>
          <div v-if="phase>=2" class="mini-cards"><span><b>Tools</b> · chamar</span><span><b>Resources</b> · ler por URI</span><span><b>Prompts</b> · escolher modelo</span></div>
        </template>
      </template>
      <template v-else-if="scene.visual==='skill'">
        <div class="skill-example">
          <div class="skill-sheet">
            <b>SKILL.md · conferir-aviso</b>
            <p><code>description</code> · Use para verificar horário, remarcação ou cancelamento em avisos de aula.</p>
            <ol><li>Confirme a turma e a data.</li><li>Leia o aviso aplicável.</li><li>Entregue resposta, fonte e lacuna.</li></ol>
          </div>
          <div class="skill-cases">
            <p v-if="phase===0">Em duplas, escrevam o gatilho. Em seguida, testem o procedimento.</p>
            <p v-if="phase>=1"><b>Aviso B · Aurora</b><br>{{a.B.value}}. Vale para esta turma e data.</p>
            <p v-if="phase>=2"><b>Aviso C · Horizonte</b><br>{{a.C.value}}. O aviso se refere a outra turma.</p>
          </div>
        </div>
      </template>
      <template v-else-if="scene.visual==='workshop'">
        <div class="actions state" aria-label="Escolher plataforma">
          <button :aria-pressed="integrationPlatform==='chatgpt'" @click="integrationPlatform='chatgpt'">ChatGPT</button>
          <button :aria-pressed="integrationPlatform==='claude'" @click="integrationPlatform='claude'">Claude</button>
        </div>
        <p class="output integration-path" role="status" v-if="integrationPlatform==='chatgpt'"><b>Plugins → Adicionar servidor MCP</b><br>Informe a URL HTTPS e a autenticação. Confira o catálogo e selecione o plugin em uma conversa nova.</p>
        <p class="output integration-path" role="status" v-else><b>Customize → Connectors → Add → Custom → Web</b><br>Informe a mesma URL, revise a autenticação e habilite o conector na conversa.</p>
        <div class="actions state" aria-label="Ensaio local com prontuário fictício"><button @click="runPatient('valid')">ID válido</button><button @click="runPatient('missing')">ID inexistente</button><button @click="runPatient('denied')">Fora do escopo</button></div>
        <p v-if="patient" class="output" role="status">{{patient.status}} · {{patient.state==='ok'?'data_retorno: 15/12/2026 (sintético)':patient.state==='empty'?'registro fictício não encontrado':'leitura negada'}}</p>
        <p v-else class="output">Ensaio local · use os botões para conferir os retornos da ferramenta.</p>
      </template>
      <template v-else-if="scene.visual==='flow'||scene.visual==='harness'">
        <div v-if="scene.visual==='flow'" class="tool-trip">
          <div><small>IDA · PEDIDO</small><span :class="{current:phase===0}">Modelo propõe</span><b aria-hidden="true">→</b><span :class="{current:phase===1}">App autoriza e consulta</span><b aria-hidden="true">→</b><span :class="{current:phase===2}">Agenda</span></div>
          <div><small>VOLTA · RESULTADO</small><span :class="{current:phase===3}">Contexto do modelo</span><b aria-hidden="true">←</b><span>Aplicação</span><b aria-hidden="true">←</b><span :class="{current:phase===2}">Registro da agenda</span></div>
        </div>
        <div class="nested" v-else><small>HARNESS · LOOP DE AÇÃO</small><div class="diagram"><span>Decidir</span><b>→</b><span>Validar e executar</span><b>↩</b><span>Observar</span></div><div v-if="phase>=1" class="inner"><small>MODELO · LOOP DE TOKEN</small><span> Prever → anexar → repetir</span></div></div>
        <p v-show="scene.visual==='flow'||phase>=1" class="output">{{scene.steps[phase]}}</p>
      </template>
      <template v-else-if="scene.visual==='compare'">
        <div class="actions state"><button @click="choice='normal'" :aria-pressed="choice==='normal'">Caso simples</button><button @click="choice='missing'" :aria-pressed="choice==='missing'">Fonte indisponível</button></div>
        <div v-if="choice" class="compare-lanes" role="status">
          <article class="card"><small>WORKFLOW · REGRAS DEFINIDAS ANTES</small><b>Agenda → quadro → regra de autoridade</b><p>{{choice==='normal'?'20h · cita B':'Último horário: 20h · quadro indisponível · pede revisão'}}</p></article>
          <article class="card good"><small>AGENTE · ESCOLHE A PRÓXIMA CONSULTA</small><b>Agenda → falta confirmar → consulta o quadro</b><p>{{choice==='normal'?'20h · cita B':'Não há outra fonte permitida · pede revisão, cita B como último aviso'}}</p></article>
        </div>
        <p v-else class="output">Use o mesmo ponto de partida para os dois: fontes A e B, nenhuma escrita e até duas consultas.</p>
      </template>
      <template v-else-if="scene.visual==='agent-run'||scene.visual==='agent-limits'">
        <AuroraAgentLab :key="scene.id" :limits="scene.visual==='agent-limits'" />
      </template>
      <template v-else-if="scene.visual==='professions'">
        <div class="actions" aria-label="Casos fictícios">
          <button v-for="(_, name) in practiceCases" :key="name" :aria-pressed="(choice||'Medicina')===name" @click="selectPracticeCase(name)">{{name}}</button>
        </div>
        <p class="practice-task">{{practiceCase.task}} <span>{{practiceCase.limit}}</span></p>
        <div class="actions" aria-label="Rodadas">
          <button :aria-pressed="phase===0" @click="phase=0">1 · Fonte disponível</button>
          <button :aria-pressed="phase===1" @click="phase=1">2 · Testar a falha</button>
        </div>
        <article class="card result" role="status">
          <small>{{phase===0?practiceCase.source:'RESULTADO DO TESTE DE FALHA'}}</small>
          <b>{{phase===0?practiceCase.excerpt:practiceCase.failure}}</b>
        </article>
      </template>
      <template v-else-if="scene.visual==='spec'">
        <ol class="practice-steps">
          <li v-for="step in scene.steps" :key="step">{{step}}</li>
        </ol>
      </template>
      <template v-else-if="scene.visual==='quiz'">
        <ul class="peer-check">
          <li><b>Evidência</b> · O trecho sustenta a resposta?</li>
          <li><b>Permissão</b> · A consulta respeitou o limite?</li>
          <li><b>Parada</b> · A falha foi comunicada à pessoa certa?</li>
        </ul>
        <div class="quiz"><button v-for="(s,i) in scene.steps" :key="s" @click="choice=String(i)" :aria-pressed="choice===String(i)">{{s}}</button></div>
        <p v-if="choice!==''" class="output" role="status">{{names[Number(choice)]}} · diga qual evidência e limite se aplicam.</p>
        <p v-else class="output">Escolha um cartão. Justifique antes de revelar.</p>
      </template>
      <template v-else>
        <div class="cards-visual"> <article v-for="(s,i) in scene.steps" :key="s" class="card step" :class="{revealed:i<=phase}"><small>{{String(i+1).padStart(2,'0')}}</small><b v-if="i<=phase">{{s}}</b><b v-else aria-hidden="true">···</b></article></div>
      </template>
    </div>
    <footer>
      <div class="actions">
        <button v-if="scene.visual==='conflict'&&phase===0" @click="phase=2">Abrir as três fontes</button>
        <button v-if="scene.visual==='rag-flow'&&phase>0&&phase<scene.steps.length-1" @click="openStage">Próxima etapa do RAG</button>
        <button v-if="scene.visual==='chunks'&&phase===0" @click="phase=2">Ver o corte incompleto</button>
        <button v-if="!['conflict','rag-flow','chunks','rag-check','tool-states','end-states','mcp-run','workshop','compare','quiz','spec','professions','agent-run','agent-limits'].includes(scene.visual)&&phase<scene.steps.length-1" @click="openStage">Próximo passo</button>
        <button v-if="scene.visual==='rag-check'&&phase===0" @click="openStage">Abrir os dois avisos</button>
        <button @click="answer=!answer" :aria-expanded="answer">{{answer?'Ocultar resposta':'Conferir resposta'}}</button>
        <button v-if="scene.visual!=='agent-run'&&scene.visual!=='agent-limits'" @click="reset">Reiniciar</button>
      </div>
      <p class="check" :class="{answered:answer}" role="status">{{answer?scene.answer:scene.question}}</p>
      <div class="refs"><span>{{scene.bridge}}</span><a v-if="refs[scene.id]" :href="refs[scene.id][1]" :download="scene.id==='PRAT-04'?'aurora.ipynb':undefined" target="_blank" rel="noopener noreferrer">{{refs[scene.id][0]}} ↗</a></div>
    </footer>
  </section>
</template>

<style scoped>
.practice-time{margin-left:12px;color:#244d63;font-size:14px;font-weight:700}
.practice-task{margin:0;font-size:18px}
.practice-task span{display:block;color:#526577;font-size:15px}
.practice-steps,.peer-check{display:grid;gap:10px;margin:0;padding-left:1.6em}
.practice-steps{font-size:21px;line-height:1.35}
.peer-check{gap:4px;margin-bottom:8px;font-size:17px}
.rag-context{display:grid;grid-template-columns:max-content 1fr;gap:10px;align-items:center;padding:7px 10px;border-left:3px solid #08765a;background:#e5f5ef;font-size:14px}
.rag-question{margin:0;font-size:18px}
.rag-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;list-style:none;margin:0;padding:0}
.rag-steps li{position:relative;padding:10px;border:1px solid #aebdcb;border-radius:6px;background:#fff;font-size:14px;line-height:1.25}
.rag-steps li+li::before{content:'→';position:absolute;left:-12px;top:13px;color:#31596e}
.rag-steps b,.rag-steps span{display:block}
.rag-steps b{font-size:16px;margin-bottom:4px}
.rag-steps li[aria-current=step]{border-color:#08765a;background:#e5f5ef}
.rag-bad-chunk{flex:none}
.rag-bad-chunk p b{display:inline;font-size:15px}
.rag-index{display:flex;justify-content:center;gap:10px;font-size:15px}
.scene-map .search-map{max-height:174px}
.tool-trip{display:grid;gap:10px}
.tool-trip>div{display:grid;grid-template-columns:105px 1fr 19px 1.25fr 19px 1fr;gap:6px;align-items:center;text-align:center}
.tool-trip small{font-size:11px;font-weight:800;color:#415c74;text-align:left}
.tool-trip span{border:1px solid #aebdcb;border-radius:6px;padding:7px 5px;background:white;font-size:15px}
.tool-trip .current{color:#14523f;border-color:#08765a;background:#e5f5ef;font-weight:700}
.skill-example{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:18px}
.skill-sheet{border-left:4px solid #08765a;padding:12px 14px;background:#edf5ef;font-size:16px}
.skill-sheet ol{padding-left:22px;margin:6px 0 0}
.skill-cases{font-size:15px}
.skill-cases p{margin:0;padding:8px 0}
.skill-cases p+p{border-top:1px solid #aebdcb}
.mcp-architecture{display:flex;gap:9px;align-items:center;justify-content:center;font-size:15px}
.mcp-host{display:grid;gap:4px;padding:6px 9px;border:2px solid #6a8191;border-radius:7px;text-align:center}
.mcp-host span,.mcp-server,.mcp-service{padding:5px 8px;border:1px solid #aebdcb;border-radius:5px;background:#fff}
.mcp-wire{display:grid;justify-items:center;min-width:48px;line-height:1}
.mcp-wire b{font-size:26px}
.mcp-architecture[data-stage="1"] :is(.mcp-wire,.mcp-server),
.mcp-architecture[data-stage="2"] :is(.mcp-wire,.mcp-server,.mcp-service){color:#14523f;background:#e5f5ef}
</style>

<style scoped>
.curso{display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:10px;height:100%;color:#202f41;font-family:inherit}.curso header p{margin:3px 0 0;font-size:17px;color:#3f5265;line-height:1.22}.curso h1{margin:4px 0 0;font-size:35px;line-height:1.09;letter-spacing:-.6px}.code{font-size:12px;color:#086d53;font-weight:800;letter-spacing:1.3px}.demo{border:1px solid #aebccc;background:#f7f9fb;border-radius:10px;padding:12px;display:flex;flex-direction:column;justify-content:center;gap:8px;min-height:0}.actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.curso button,.curso select{border:1px solid #8396ab;border-radius:5px;background:#fff;color:#20354b;padding:5px 10px;font-size:14px;font-weight:650;cursor:pointer;line-height:1.22}.curso button:hover,.curso button:focus-visible,.curso button[aria-pressed=true]{color:white;background:#245b6b;border-color:#245b6b}.curso button:focus-visible,.curso select:focus-visible{outline:3px solid #e0a743;outline-offset:2px}.curso footer{display:grid;gap:5px}.check{margin:0;padding:7px 10px;border-left:3px solid #956b20;color:#614818;background:#fff7e2;font-size:15px;line-height:1.23}.check.answered{color:#13523f;border-color:#08765a;background:#e5f5ef}.refs{font-size:12px;color:#4c6075;display:flex;justify-content:space-between;align-items:end;gap:12px;white-space:normal}.refs a{color:#145368;text-decoration:underline}.cards-visual{display:flex;align-items:stretch;gap:10px;justify-content:center}.card{min-width:0;flex:1;background:white;padding:12px;border:1px solid #b2c0ce;border-radius:7px;font-size:15px;line-height:1.25;box-shadow:0 2px 0 #dce4ea}.card small,.nested small{display:block;font-size:11px;font-weight:800;color:#415c74;letter-spacing:.5px;margin-bottom:6px}.card p{margin:4px 0}.card b{display:block;font-size:17px}.card.good{border-top:4px solid #08765a}.card.bad{border-top:4px solid #a34632}.card.report{border-left:6px solid #2e5f83}.arrow,.diagram b{color:#235971;align-self:center}.card.step:not(.revealed){color:#536d82;border-style:dashed;box-shadow:none}.diagram,.mini-cards{display:flex;justify-content:center;gap:9px;flex-wrap:wrap}.diagram span,.mini-cards span{border:1px solid #aebdcb;border-radius:6px;padding:8px 10px;background:#fff;font-weight:700;font-size:15px}.nested{padding:10px;border:2px dashed #6a8191;border-radius:10px}.nested .inner{margin-top:8px;background:#e0f0ee;border:1px solid #77a597;border-radius:5px;padding:7px 10px;font-size:16px}.nested .inner small{display:inline;margin-right:10px}.output{margin:0;padding:7px 10px;background:#e4eff6;color:#1a4161;border-radius:5px;font-size:15px;line-height:1.25}.state-grid,.quiz{display:flex;gap:8px;flex-wrap:wrap}.state-grid button,.quiz button{flex:1;min-width:110px}.result{flex:none}.chat-demo{display:grid;gap:7px;max-width:710px;width:100%;margin:0 auto}.bar{border-bottom:1px solid #99aaba;font-size:14px;padding-bottom:5px;font-weight:700}.bar small{float:right;font-weight:400}.bubble{border-radius:8px 8px 2px 8px;background:#e4edf6;color:#243b53;padding:6px 10px;font-size:16px;margin-left:auto;max-width:90%;width:max-content}.bubble.reply{background:#e0f2ea;color:#1b5846;margin-left:0;border-radius:8px 8px 8px 2px}.bubble small{display:block;font-size:10px;font-weight:800}.search-map{width:100%;height:min(100%,204px);min-height:124px}.search-map text{fill:#233b50;font-size:15px;font-family:inherit}
.diagram.fluxo .current{background:#d9eee8;border-color:#08765a;box-shadow:0 0 0 2px #08765a;color:#174e3c}.compare-lanes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.glyph{display:grid;place-items:center;background:#e2eff4;border-radius:7px;width:38px;height:38px;margin-bottom:10px;color:#16576d;font-size:24px;font-weight:750}.pro-cards .card:nth-child(2) .glyph{background:#f5e9e1;color:#854125}.pro-cards .card:nth-child(3) .glyph{background:#e2f2e6;color:#235a37}</style>
