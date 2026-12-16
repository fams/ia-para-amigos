<script setup>
import { ref, computed } from 'vue'
defineProps({scene:String})
const textos = [
 {id:'P1', fonte:'Relatório de arborização, p. 2', texto:'A copa das árvores reduz a incidência direta de sol sobre os bancos.', x:4,y:1},
 {id:'P2', fonte:'Prestação de contas, p. 4', texto:'A compra e o plantio das mudas custaram 800 reais.',x:1,y:4},
 {id:'P3', fonte:'Guia de visitação, p. 1', texto:'Os portões do parque abrem às sete horas.',x:0,y:0}
]
const busca=ref(0), fase=ref(0), caso=ref(0), aberto=ref(false)
const perguntas=[{q:'Onde encontro sombra?',x:4,y:2},{q:'Qual foi o gasto com plantio e mudas?',x:2,y:4}]
const alvo=computed(()=>perguntas[busca.value])
const ordem=computed(()=>textos.map(p=>({...p,d:Math.hypot(alvo.value.x-p.x,alvo.value.y-p.y)})).sort((a,b)=>a.d-b.d))
const acervo=computed(()=>caso.value===2 ? textos.slice(1) : textos)
const pergunta=computed(()=>caso.value===1?'Em qual praça encontro esses bancos?':'O que protege os bancos do sol?')
const contexto=computed(()=>acervo.value.find(p=>p.id==='P1'))
const resposta=computed(()=>!contexto.value?'Os textos disponíveis tratam de custo e de horário. Falta uma fonte sobre a proteção dos bancos.':caso.value===1?'O relatório descreve a proteção dos bancos, mas não identifica a praça.':'A copa das árvores protege os bancos do sol, segundo P1, página 2.')
</script>
<template>
<CenaAula v-if="scene==='sft'" tema="Treinamento supervisionado" titulo="Como ensinar o modelo a citar uma fonte?">
 <p class="menor">Acervo fictício da prefeitura. P1, {{textos[0].fonte}}</p>
 <p class="voz">“{{textos[0].texto}}”</p>
 <div class="acoes"><button :aria-pressed="!aberto" @click="aberto=false">O que protege do sol?</button><button :aria-pressed="aberto" @click="aberto=true">Em qual bairro?</button></div>
 <p class="foco"><b>Resposta de treino</b><br>{{aberto?'O relatório não informa o bairro.':'Segundo P1, página 2, a copa das árvores reduz a incidência direta de sol sobre os bancos.'}}</p>
 <template #rodape>O ajuste supervisionado (SFT) usa exemplos resolvidos para ajustar os pesos. Como avaliar uma citação?</template>
</CenaAula>
<CenaAula v-else-if="scene==='trechos'" tema="Busca em três documentos fictícios" titulo="Onde aparece a palavra “sombra”?">
 <div><div v-for="(p,i) in textos" :key="p.id" class="registro"><b>{{p.id}}<br><small>{{p.fonte}}</small></b><p :class="{err:aberto&&!i}">{{aberto&&!i?'“… reduz a incidência direta de sol …”':p.texto}}</p></div></div>
 <div class="acoes"><button @click="aberto=!aberto">{{aberto?'Repor trecho inteiro':'Encurtar P1'}}</button><span>{{aberto?'Quem reduz? Sobre o quê?':'Qual passagem interessa mesmo sem a palavra exata?'}}</span></div>
 <template #rodape>Um chunk é um trecho preparado para busca. Pode conter muitos tokens e precisa manter o sentido e a referência.</template>
</CenaAula>
<CenaAula v-else-if="scene==='mapa'" tema="Busca por significado" titulo="Qual trecho fica mais perto da pergunta?">
 <div class="acoes"><button v-for="(p,i) in perguntas" :key="p.q" :aria-pressed="busca===i" @click="busca=i">{{p.q}}</button></div>
 <div class="duas">
 <svg viewBox="0 0 435 300" role="img" aria-label="Eixos didáticos de sombra e custo. As posições dos três trechos ficam fixas.">
  <g v-for="i in [0,1,2,3,4]" :key="i" style="font-size:15px" fill="#45606a">
   <path :d="'M44 '+(250-i*51)+'H399 M'+(44+i*78)+' 31V250'" fill="none" stroke="#cedad7"/>
   <text x="20" :y="255-i*51">{{i}}</text><text :x="40+i*78" y="277">{{i}}</text>
  </g>
  <text x="40" y="19" style="font-size:17px">Custo</text><text x="362" y="279" style="font-size:17px">Sombra</text>
  <line :x1="44+alvo.x*78" :y1="250-alvo.y*51" :x2="44+ordem[0].x*78" :y2="250-ordem[0].y*51" stroke="#8c3242" stroke-width="3" stroke-dasharray="6 4"/>
  <g v-for="p in textos" :key="p.id" :transform="'translate('+(44+78*p.x)+','+(250-51*p.y)+')'"><circle r="9" fill="#006d67"/><text x="14" y="6" style="font-size:18px">{{p.id}}</text></g>
  <g :transform="'translate('+(44+78*alvo.x)+','+(250-51*alvo.y)+')'"><circle r="10" fill="#8c3242"/><text x="-15" y="6" text-anchor="end" font-weight="bold" style="font-size:18px" fill="#8c3242">Pergunta</text></g>
 </svg>
 <div class="lista" aria-live="polite"><small>Por distância em linha reta</small><h2>{{ordem.map(p=>p.id).join('  ›  ')}}</h2><p>“{{ordem[0].texto}}”</p><b>{{ordem[0].fonte}}</b><small>O índice liga cada vetor ao trecho e à fonte. A busca termina aqui.</small></div>
 </div>
 <template #rodape>Aqui escolhemos as posições à mão. Na busca vetorial, um modelo de embeddings cria vetores comparáveis para trechos e perguntas, em muitas dimensões sem rótulos.</template>
</CenaAula>
<CenaAula v-else-if="scene==='rag'" tema="Geração aumentada por recuperação (RAG)" titulo="Quando aparece a primeira frase nova?">
 <p class="voz">{{pergunta}}</p>
 <div class="rota"><template v-for="(rotulo,i) in ['Pergunta','Busca','Contexto do modelo','Resposta']" :key="i"><i v-if="i">→</i><span :class="{ativo:fase===i}">{{rotulo}}</span></template></div>
 <div class="foco" style="min-height:112px" aria-live="polite">
 <p v-if="fase===0">A aplicação envia a pergunta ao buscador. Qual dos três trechos você entregaria a quem vai responder?</p>
 <p v-if="fase===1"><b>Trecho recuperado</b> · P1, p. 2<br>“{{textos[0].texto}}”</p>
 <p v-if="fase===2"><b>O modelo recebe a pergunta e a fonte</b><br>{{pergunta}}<br>P1, p. 2. “{{textos[0].texto}}”</p>
 <p v-if="fase===3"><b>Resposta encenada</b><br>{{resposta}}</p>
 </div>
 <div class="acoes"><button class="acao" @click="fase=(fase+1)%4">{{['Buscar trecho','Montar contexto','Gerar resposta','Reiniciar'][fase]}}</button><small>Exemplo local com resposta pré-escrita.</small></div>
 <template #rodape>A busca devolve texto existente. O gerador usa esse texto para redigir. Qual passagem sustenta a resposta?</template>
</CenaAula>
<CenaAula v-else tema="RAG com dados fictícios" titulo="O que a evidência permite afirmar?">
 <div class="acoes"><button v-for="(s,i) in ['Proteção dos bancos','Nome da praça','Retirar P1']" :key="i" :aria-pressed="caso===i" @click="caso=i;aberto=false">{{s}}</button></div>
 <p class="voz">{{pergunta}}</p>
 <div class="duas">
 <div class="lista"><b>Textos disponíveis no contexto</b><p v-if="contexto">P1, p. 2. “{{contexto.texto}}”</p><p v-else class="menor" v-for="p in acervo" :key="p.id">{{p.id}}. {{p.texto}}</p></div>
 <div class="lista"><button @click="aberto=!aberto">{{aberto?'Ocultar resposta':'Conferir resposta'}}</button><p v-if="aberto" class="foco" aria-live="polite">{{resposta}}</p></div>
 </div>
 <template #rodape>Uma passagem relacionada pode deixar a pergunta em aberto. E se o dado estiver na agenda de um sistema?</template>
</CenaAula>
</template>
