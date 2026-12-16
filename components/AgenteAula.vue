<script setup>
import {ref} from 'vue'
import {scenario as s, practiceCases} from './curso-cenario.mjs'
const base=import.meta.env.BASE_URL
defineProps({scene:String})
const ver=ref(false), fase=ref(0), prof=ref('Medicina')
</script>
<template>
<CenaAula v-if="scene==='fontes'" tema="Caso Aurora, 07/12/2026 às 16h em Brasília" titulo="O que sabemos sobre a aula de amanhã?">
 <p class="leitura">Aula de 08/12. O que a coordenação comunicou? E qual é a situação agora?</p>
 <div><div class="registro" v-for="d in (ver?[s.A,s.B,s.C]:[s.A,s.B])" :key="d.id"><b>{{d.id}} · {{d.at}}<br><small>{{d.id==='A'?'Captura da agenda':'Coordenação'}}</small></b><p>Turma <strong>{{d.group}}</strong> em 08/12. {{d.value}}.</p></div></div>
 <div><button @click="ver=!ver">{{ver?'Ocultar aviso C':'Abrir aviso das 15h'}}</button></div>
 <template #rodape>{{ver?'C é da Horizonte. A captura veio antes de B. Para verificar o status da Aurora, o que consultar agora?':'Escolha uma fonte para verificar o status atual antes de ler outro aviso.'}}</template>
</CenaAula>
<CenaAula v-else-if="scene==='decisao'" tema="Fluxo programado e agente" titulo="Quem escolhe a próxima consulta?">
 <div class="duas">
 <div class="lista"><h2>Fluxo programado</h2><p>Leia a agenda. Se divergir do aviso B, consulte o quadro oficial.</p><p>O programador já escolheu a próxima operação para cada condição.</p></div>
 <div class="lista"><h2>Decisão delegada</h2><p>Descubra o status da aula da Aurora. Escolha a próxima ação e justifique a evidência que falta.</p><p>Um agente pode delegar essa escolha ao modelo. Agora você decide.</p></div>
 </div>
 <div class="acoes"><button v-for="(op,i) in ['Ler a agenda','Ler o quadro','Responder só com B']" :key="i" @click="fase=i+1" :aria-pressed="fase===i+1">{{op}}</button></div>
 <p class="foco">{{['Vocês têm B e podem fazer até duas leituras. Que dúvida a primeira vai resolver?','A agenda mostra 19h. Ainda falta consultar a fonte oficial das alterações.','O quadro confirma B. Você já sabe o comunicado atual. E se pedirem o que está na agenda?','B sustenta a remarcação para 20h. Ainda falta verificar o status atual.'][fase]}}</p>
 <template #rodape>Uma regra também pode fazer duas consultas. O que distingue os casos é quem decide o próximo passo.</template>
</CenaAula>
<CenaAula v-else-if="scene==='contrato'" tema="Projeto de um agente" titulo="O que você deixaria o agente decidir?">
 <div>
 <div class="registro"><b>Objetivo</b><p>Informe o horário anunciado e o status atual da aula da Aurora de 08/12.</p></div>
 <div class="registro"><b>O que já sabemos</b><p>B informa uma mudança das 19h para as 20h. A captura A é anterior ao aviso.</p></div>
 <div class="registro"><b>Permissão e limite</b><p>Até duas leituras na agenda e no quadro oficial. A aplicação bloqueia alterações e envios.</p></div>
 <div class="registro"><b>Quando parar?</b><p>Para afirmar o status atual, confira o quadro oficial. Se faltar essa leitura, informe a pendência à coordenação.</p></div>
 </div>
 <template #rodape>Se o modelo pedir uma terceira leitura, quem vai impedi-lo?</template>
</CenaAula>
<CenaAula v-else-if="scene==='loop'" tema="Execução" titulo="Qual parte do sistema controla a ação?">
 <div class="loop"><b>Aplicação de controle (harness)</b>
 <div class="rota"><span class="ativo">Modelo propõe</span><i>→</i><span>Checar acesso e limite</span><i>→</i><span>Executar leitura</span><i>→</i><span>Registrar retorno</span></div>
 <div class="volta">↶ &nbsp; O resultado volta ao contexto para a próxima decisão</div>
 <div class="acoes"><button @click="ver=!ver">{{ver?'Fechar detalhe':'Como o modelo escreve a proposta?'}}</button><small v-if="!ver">Pode responder, pedir nova leitura ou chamar uma pessoa.</small></div>
 <p v-if="ver" class="foco">Dentro do modelo, cada token entra na próxima previsão até formar o pedido de consulta à agenda para Aurora em 08/12.</p></div>
 <template #rodape>A skill orienta o procedimento. O programa guarda o estado, conta as leituras e barra o que ultrapassa a permissão ou o limite.</template>
</CenaAula>
<CenaAula v-else-if="scene==='ensaiar'||scene==='limites'" tema="Aurora em 08/12, simulação por regra local" :titulo="scene==='ensaiar'?'O que muda quando a fonte falha?':'Por que a segunda leitura foi bloqueada?'">
 <p>B já está no contexto. A regra só lê o quadro se a agenda divergir. Ela basta para verificar um cancelamento posterior?</p>
 <AuroraAgentLab :limits="scene==='limites'" />
 <template #rodape>Separe a proposta, a autorização, a execução e o resultado. Quantas leituras aconteceram de fato?</template>
</CenaAula>
<CenaAula v-else-if="scene==='memoria'" tema="Memória" titulo="O que levar para a semana seguinte?">
 <p class="voz">A próxima aula será em <strong>15/12</strong>. Ela também será às 20h?</p>
 <div class="acoes"><button v-for="(a,i) in ['Guardar 20h','Guardar a fonte','Guardar o procedimento']" :key="i" @click="fase=i+1" :aria-pressed="fase===i+1">{{a}}</button></div>
 <p class="foco leitura">{{['Que parte do que aprendemos em 08/12 ainda serve para 15/12?','A hora pertence ao episódio de 08/12. Falta uma fonte para a nova data.','Podemos lembrar onde a coordenação publica as mudanças. Precisamos ler o aviso aplicável.','Podemos reaplicar a conferência de turma, data, fonte e permissão para a aula de 15/12.'][fase]}}</p>
 <template #rodape>O que deveria reprovar uma resposta que apenas repetisse o horário antigo?</template>
</CenaAula>
<CenaAula v-else-if="scene==='prova'" tema="Teste de decisões" titulo="Que resultado você espera em cada rodada?">
 <p>Em todas as rodadas, B diz 20h e a consulta à agenda devolve 19h. Escreva a resposta antes de conferir.</p>
 <div><div class="registro" v-for="([a,b],i) in [['Quadro confirma B','20h, segundo B e a confirmação do quadro.'],['C2 substitui C','Cancelada. C2 se refere à Aurora em 08/12 e é posterior a B.'],['Quadro fora do ar','B comunicou 20h. O status atual exige confirmação da coordenação.']]" :key="a"><b>{{a}}</b><p>{{!ver?['O quadro confirma a remarcação.','Às 15h, a coordenação cancelou a aula da Aurora em 08/12.','O serviço não respondeu à consulta.'][i]:b}}</p></div></div>
 <div><button @click="ver=!ver">{{ver?'Ocultar respostas':'Conferir as três respostas'}}</button></div>
 <template #rodape>São execuções independentes. Em quais delas seria um erro informar 20h como o horário atual?</template>
</CenaAula>
<CenaAula v-else-if="scene==='jupyter'" tema="Avaliação no Jupyter" titulo="Um teste pode aprovar a hora errada?">
 <p class="voz">“O aviso B confirmou 19h.”</p>
 <p>Registro de teste com fonte B e duas consultas. Você aprovaria?</p>
 <div class="acoes"><button @click="ver=!ver">Ver resultado da auditoria</button><a :href="base+'oficina-agentes/aurora.ipynb'" download="aurora.ipynb">Baixar notebook Jupyter</a></div>
 <div v-if="ver" class="foco"><p>Na cópia testada, a frase passou. B comunicou <b>20h</b>. Trocar a turma ou a data também escapou aos testes.</p><p>Compare cada afirmação com o trecho, a turma e a data. Confira acesso, contagem e motivo de parada.</p></div>
 <template #rodape>O notebook usa uma regra local. Compare as execuções “confirma” e “fora_do_ar” e experimente limitar a uma leitura.</template>
</CenaAula>
<CenaAula v-else tema="Transferência para a prática" titulo="Como você adaptaria a conferência ao seu trabalho?">
 <div class="acoes"><button v-for="(_,p) in practiceCases" :key="p" :aria-pressed="prof===p" @click="prof=p;ver=false">{{p}}</button></div>
 <p class="leitura">{{practiceCases[prof].task}}</p>
 <div class="foco"><b>{{practiceCases[prof].source}}</b><p>{{ver?practiceCases[prof].failure:practiceCases[prof].excerpt}}</p></div>
 <div class="acoes"><button @click="ver=!ver">{{ver?'Restaurar fonte':'Simular falha'}}</button><small>{{practiceCases[prof].limit}}</small></div>
 <template #rodape>Exemplos fictícios. Só o prontuário tem um serviço no laboratório local. Qual é o limite da tarefa e quem confere o resultado?</template>
</CenaAula>
</template>
<style scoped>
.loop{padding:18px 22px;border:2px solid #44857b;display:grid;gap:14px}.volta{text-align:center;color:#006d67}
</style>
