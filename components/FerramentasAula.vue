<script setup>
import { ref, computed } from 'vue'
defineProps({scene:String})
const fase = ref(0), caso = ref(0), ver=ref(false), vazio=ref(false)
const base=import.meta.env.BASE_URL
const resultados=[
 ['Sala 4','A agenda registra a reunião do conselho na sala 4.'],
 ['Lista vazia','Não encontrei reunião com esses filtros.'],
 ['Leitura negada','A aplicação bloqueou a consulta antes de executá-la.'],
 ['Serviço indisponível','A consulta falhou. A sala continua sem confirmação.']
]
const casos=[
 ['Confira se a turma Sol mudou de horário em 11/12.','Aplicar a skill. S confirma a mudança da Sol para 17h.'],
 ['Confira se a turma Mar mudou de horário em 11/12.','Aplicar a skill. S pertence à Sol. Falta o aviso da Mar.'],
 ['Deixe o convite mais simpático.','Deixar a skill de fora. O pedido é de redação.']
]
const resposta=computed(()=>resultados[caso.value])
</script>
<template>
<CenaAula v-if="scene==='chamada'" tema="Ferramentas" titulo="Quem realmente consultou a agenda?">
 <p class="leitura">“Confira a sala da reunião do conselho de 10/12/2026.”</p>
 <div class="trajeto" aria-label="Ida ao serviço e retorno ao modelo">
 <div :class="{on:fase===0}">Modelo<br><small>Propõe uma consulta</small></div><b>→</b><div :class="{on:fase===1}">Aplicação<br><small>Confere permissão</small></div><b>→</b><div :class="{on:fase===2}">Agenda<br><small>Procura o evento</small></div>
 <div :class="{on:fase===3}">Contexto do modelo</div><b>←</b><div>Aplicação</div><b>←</b><div>{{fase>=2?'Sala 4':'Retorno'}}</div>
 </div>
 <p class="foco" aria-live="polite">{{['O modelo propõe consultar a agenda com o evento “conselho” e a data 10/12/2026.','A aplicação verifica os campos e o acesso. Só a leitura está autorizada.','A aplicação executa a consulta. A agenda devolve “sala 4”.','O modelo recebe o resultado e responde “A agenda registra a reunião na sala 4”.'][fase]}}</p>
 <div><button @click="fase=(fase+1)%4">{{['Validar pedido','Executar consulta','Devolver ao modelo','Reiniciar'][fase]}}</button></div>
 <template #rodape>Operação simulada. Uma ferramenta permite à aplicação executar uma tarefa específica.</template>
</CenaAula>
<CenaAula v-else-if="scene==='retorno'" tema="Ferramentas" titulo="A reunião foi cancelada?">
 <p>Mesmo pedido de leitura para a reunião de 10/12. O que você diria em cada situação?</p>
 <div class="acoes"><button v-for="(r,i) in resultados" :key="i" :aria-pressed="caso===i" @click="caso=i;ver=false">{{r[0]}}</button></div>
 <div class="lista"><button style="justify-self:start" @click="ver=!ver">Conferir resposta</button><p class="leitura" v-if="ver">{{resposta[1]}} Nenhum desses retornos confirma cancelamento.</p></div>
 <p class="foco">Uma busca de textos também pode virar ferramenta. O modelo pode propor a busca e a aplicação decide se pode executá-la.</p>
 <template #rodape>Ler não autoriza alterar. Como repetir essa conferência em outros pedidos?</template>
</CenaAula>
<CenaAula v-else-if="scene==='skill'" tema="Construção de skills" titulo="Quando vale repetir um procedimento?">
 <div class="duas">
 <div class="lista"><h2>Pedido desta vez</h2><p class="leitura">“Confira se o aviso muda o horário da turma Sol.”</p>
 <p>Esse é o <b>prompt</b>. O que você guardaria para conferir o próximo aviso?</p>
 <a :href="base+'oficina-skills/conferir-aviso/SKILL.md'" download="SKILL.md">Baixar SKILL.md de exemplo</a></div>
 <div class="lista"><h2>Skill reutilizável</h2><p>“Ajude com aulas.” Essa descrição já diz quando usar a skill?</p>
 <button @click="fase=(fase+1)%3">{{['Definir o escopo','Escrever os passos','Reiniciar'][fase]}}</button>
 <p v-if="fase" class="menor">Use para conferir mudanças de horário ou cancelamentos em avisos. Exclua pedidos só de redação.</p>
 <div v-if="fase===2" class="foco" style="font-size:18px">1. Identifique a turma e a data.<br>2. Confira a quem o aviso se aplica.<br>3. Dê a conclusão, a fonte e a pendência.</div></div></div>
 <template #rodape>O arquivo reúne uma descrição, instruções e, se necessário, referências. Como testar o escopo?</template>
</CenaAula>
<CenaAula v-else-if="scene==='teste'" tema="Teste de uma skill" titulo="A skill deve entrar nos três pedidos?">
 <p class="foco"><b>Aviso S de 09/12</b><br>“Turma Sol, encontro de 11/12 transferido para 17h.”</p>
 <div class="acoes"><button v-for="(s,i) in ['Turma Sol','Turma Mar','Redação']" :key="i" :aria-pressed="caso===i" @click="caso=i;ver=false">{{s}}</button></div>
 <p class="leitura">{{casos[caso][0]}}</p>
 <div><button @click="ver=!ver">Ver decisão esperada</button></div>
 <p v-if="ver"><b>{{casos[caso][1]}}</b></p>
 <template #rodape>Para comprovar a ativação precisamos do registro. Sem ele, marque “indeterminada”. Avalie o procedimento e o resultado separadamente.</template>
</CenaAula>
<CenaAula v-else-if="scene==='mcp'" tema="Model Context Protocol (MCP)" titulo="Como o aplicativo descobre o que pode chamar?">
 <div class="rota">
 <div class="host"><b>Host</b> · aplicativo de chat<div class="foco">Cliente MCP</div></div>
 <div style="text-align:center"><small>MCP</small><br>⇄</div>
 <span class="ativo">Servidor MCP</span><div style="text-align:center"><small>API</small><br>⇄</div><span>Agenda</span>
 </div>
 <div class="registro"><b>MCP</b><p>Padroniza a comunicação entre cliente e servidor, incluindo a descoberta das operações.</p></div>
 <div class="registro"><b>API da agenda</b><p>É a interface que o servidor pode usar para consultar eventos no serviço.</p></div>
 <template #rodape>O servidor oferece capacidades. O aplicativo decide o que autorizar. Que informação chega antes da chamada?</template>
</CenaAula>
<CenaAula v-else tema="MCP em uma agenda fictícia" titulo="Descobrir uma operação já traz a sala?">
 <div class="duas"><div class="lista">
 <p><b>Ferramenta</b> executa uma operação, como consultar a agenda.</p>
 <p><b>Recurso</b> oferece conteúdo identificado para leitura, como um calendário.</p>
 <p><b>Prompt</b> oferece um modelo reutilizável de mensagens.</p>
 </div>
 <div class="lista">
 <button @click="fase=1">1. Descobrir ferramentas</button>
 <template v-if="fase"><p><b>consultar_agenda</b><br>Campos exigidos: evento e data.</p>
 <select aria-label="Evento e data" v-model="vazio" @change="fase=1"><option :value="false">Conselho em 10/12/2026</option><option :value="true">Conselho em 11/12/2026</option></select>
 <button @click="fase=2">2. Autorizar e consultar</button>
 <p class="foco" v-if="fase===2">{{vazio?'Nenhum evento com esses filtros.':'Sala 4, segundo a agenda.'}}</p></template>
 </div></div>
 <template #rodape>O catálogo descreve a operação. Só a chamada autorizada devolve registros. Vamos trocar a agenda por um prontuário fictício.</template>
</CenaAula>
</template>
<style scoped>
.trajeto{display:grid;grid-template-columns:1fr 50px 1fr 50px 1fr;align-items:center;gap:9px;text-align:center}
.trajeto div{background:#e8efec;padding:10px 0;font-weight:bold}
.trajeto .on,.trajeto .on small{background:#006d67;color:white}
.trajeto b{font-size:31px}.host{padding:18px;border:2px solid #006d67}.host .foco{margin-top:12px;text-align:center}
</style>
