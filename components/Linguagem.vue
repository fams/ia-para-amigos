<script setup>
import {ref,computed} from 'vue'
defineProps({scene:String})
const ver=ref(false), plural=ref(false), pos=ref(0), n=ref(20)
const inicio=computed(()=>plural.value?'As chaves':'A chave')
const verbo=computed(()=>plural.value?'ficaram':'ficou')
const partes=computed(()=>[inicio.value,'que os convidados','deixaram perto dos livros,','depois da reunião de ontem,'])
const saidas = ref([])
const opcoes = computed(()=>({
  '':[['Leve',60],['Pegue',30],['Não',10]],
  'Leve':[['a',80],['sua',20]], 'Pegue':[['a',50],['sua',50]],
  'Não':[['esqueça',70],['perca',30]]
})[saidas.value[0]||''])
function anexar(){
 if (saidas.value.length===2) {saidas.value.push(({esqueça:'dela.',perca:'isso.'})[saidas.value[1]]||'chave.');return}
 let resto=n.value
 const opcao=opcoes.value.find(([,p])=>(resto-=p)<=0)
 if(opcao) saidas.value.push(opcao[0])
 n.value=20
}
</script>
<template>
<CenaAula v-if="scene==='tokens'" tema="Representação" titulo="Como uma palavra vira números?">
 <p class="maior">Leve a chave.</p>
 <div class="linha pecas"><div v-for="(t,i) in ['Leve','a','chave','.']" :key="t"><strong>{{t}}</strong><small>ID {{[31,7,82,4][i]}}</small></div></div>
 <p class="leitura">Cada peça é um <b>token</b>. Pode ser uma palavra, parte dela ou pontuação. O identificador indica qual linha da tabela procurar.</p>
 <p class="menor">Divisão e identificadores inventados para o exemplo.</p>
 <template #rodape>Se “chave” é 82 e “janela” é 83, os números vizinhos tornam as palavras parecidas?</template>
</CenaAula>
<CenaAula v-else-if="scene==='eixos'" tema="Vetores" titulo="Quem escolhe o que significa estar perto?">
 <div class="duas">
 <svg viewBox="0 0 445 338" role="img" aria-label="Posições ilustrativas de chave, moeda e geladeira por facilidade de transporte e tamanho ou valor financeiro">
  <path d="M46 30V290H420" stroke="#536e76" stroke-width="2" fill="none"/>
  <text x="45" y="21" style="font-size:17px">{{ver?'Valor financeiro':'Tamanho'}}</text>
  <text x="418" y="320" text-anchor="end" style="font-size:17px">Facilidade de transportar</text>
  <g v-for="([nome,x,y],i) in [['Geladeira',90,66],['Chave',305,ver?128:210],['Moeda',371,ver?260:255]]" :key="i">
   <circle :cx="x" :cy="y" r="9" :fill="i===1?'#8c3242':'#006d67'"/>
   <text :x="x" :y="y-19" text-anchor="middle" font-weight="bold" style="font-size:19px">{{nome}}</text>
  </g>
 </svg>
 <div class="lista"><p class="voz">Onde você colocaria uma chave?</p><p>Dois números localizam cada objeto no desenho. Juntos, formam um <b>vetor</b>.</p>
 <button @click="ver=!ver">{{ver?'Voltar ao tamanho':'Trocar tamanho por valor financeiro'}}</button>
 <small>Posições escolhidas à mão. Imagine uma chave cara de repor e uma moeda de baixo valor.</small></div>
 </div>
 <template #rodape>A vizinhança depende das características escolhidas e de como medimos a distância.</template>
</CenaAula>
<CenaAula v-else-if="scene==='historia'" tema="História dos embeddings" titulo="E se o próprio texto fornecer as coordenadas?">
 <div>
 <div class="registro"><a href="https://pubmed.ncbi.nlm.nih.gov/14930159/" target="_blank">Osgood, 1952</a><p>Pessoas avaliam conceitos em escalas como forte e fraco. As avaliações dão as posições.</p></div>
 <div class="registro"><a href="https://aclanthology.org/1963.earlymt-1.12/" target="_blank">Giuliano, 1963</a><p>Contar as palavras e os contextos em que aparecem revela associações nos textos.</p></div>
 <div class="registro"><a href="https://www.microsoft.com/en-us/research/wp-content/uploads/2016/11/Information-Retrieval-using-a-Singular-Value-Decomposition-Model-of-Latent-Semantic-Structure.pdf" target="_blank">Furnas et al., 1988</a><p>Padrões de termos em documentos permitem calcular novos eixos, sem nomeá-los antes.</p></div>
 <div class="registro"><a href="https://www.jmlr.org/papers/v3/bengio03a.html" target="_blank">Bengio et al., 2003</a><p>Ao treinar uma rede para prever palavras, os pesquisadores também ajustam os vetores de entrada.</p></div></div>
 <template #rodape>Em cada abordagem, o que permite aproximar duas palavras?</template>
</CenaAula>
<CenaAula v-else-if="scene==='linha'" tema="Embedding de entrada" titulo="O que encontramos em cada tabela?">
 <div class="duas">
 <div class="lista"><h2>Markov de primeira ordem</h2><p>Última letra do texto</p><p class="maior">Q</p><div class="prob"><span style="width:100%">U em 3.392 de 3.392 pares</span></div><p>Essa linha já dá a distribuição da próxima letra em <i>Brás Cubas</i>.</p></div>
 <div class="lista"><h2>Entrada da rede</h2><p>Identificador do token “chave”</p><p class="maior">82</p><p class="foco">[ 0,2 &nbsp; −0,7 &nbsp; 0,4 &nbsp; … ] <small>ilustração</small></p><p>O <b>embedding</b> reúne características aprendidas que as camadas vão usar.</p></div>
 </div>
 <template #rodape>As duas tabelas podem ficar fixas durante o uso. Como a rede usa a palavra no contexto?</template>
</CenaAula>
<CenaAula v-else-if="scene==='pista'" tema="Contexto" titulo="O que ficou sobre a mesa?">
 <p class="voz"><strong>{{inicio}}</strong> que os convidados deixaram perto dos livros, depois da reunião de ontem, <strong>{{ver?verbo:'________'}}</strong> sobre a mesa.</p>
 <div class="acoes"><button @click="ver=!ver">{{ver?'Ocultar verbo':'Ficou ou ficaram?'}}</button><button @click="plural=!plural;ver=false">Trocar para “{{plural?'A chave':'As chaves'}}”</button></div>
 <p class="leitura">“Convidados” e “livros” continuam no plural. Qual pista faz a resposta mudar?</p>
 <template #rodape>Como levar a informação do começo da frase até a posição que prevê o verbo?</template>
</CenaAula>
<CenaAula v-else-if="scene==='rnn'" tema="Rede recorrente (RNN)" titulo="O que precisa sobreviver à leitura?">
 <p class="leitura"><span v-for="(parte,i) in partes" :key="i" :style="{color:i>pos?'#819298':'#142f40',fontWeight:i===pos?700:400}">{{parte}} </span>_____</p>
 <div class="rota"><span>{{pos?'Estado anterior':'Estado inicial'}}</span><i>+</i><span class="ativo">{{partes[pos]}}</span><i>→</i><span>Estado atualizado</span></div>
 <p>Cada passo atualiza um resumo numérico da sequência. Se a rede perder a pista de número, pode errar o verbo.</p>
 <div class="acoes"><button :disabled="pos===3" @click="pos++">Próximo passo</button><button @click="pos=0">Reiniciar</button><button @click="plural=!plural;pos=0">Trocar singular e plural</button></div>
 <template #rodape>Aqui agrupamos palavras para acompanhar a leitura. E se pudéssemos consultar várias posições de uma vez?</template>
</CenaAula>
<CenaAula v-else-if="scene==='treino'" tema="Pré-treino" titulo="Quem deixou o gabarito no texto?">
 <p class="maior">A turma abriu o <strong>{{ver?'livro':'______'}}</strong></p>
 <button style="align-self:start" @click="ver=!ver">{{ver?'Cobrir a palavra':'Revelar a próxima palavra'}}</button>
 <div v-if="ver" class="lista">
 <div v-for="(a,i) in [20,30]" :key="a" style="display:grid;grid-template-columns:105px 1fr;align-items:center"><b>{{i?'Depois':'Antes'}}</b><div class="prob"><span :style="{width:a+'%'}">livro {{a}}%</span><span :style="{width:75-a+'%'}">caderno {{75-a}}%</span><span style="width:25%">outras 25%</span></div></div>
 <p>O treino ajustou pesos. A perda caiu mesmo com “caderno” na frente, como no exemplo do dígito 2.</p></div>
 <template #rodape>Exemplo simulado. Quando pedimos um recado novo, quem tem a próxima palavra correta?</template>
</CenaAula>
<CenaAula v-else tema="Geração de texto" titulo="Em que instante prever vira escrever?">
 <p>“Escreva três palavras para eu lembrar da chave.”</p>
 <p class="maior"><strong>{{saidas.join(' ') || '…'}}</strong></p>
 <template v-if="saidas.length<2">
 <div class="prob"><span v-for="[t,p] in opcoes" :key="t" :style="{width:p+'%'}">{{t}} {{p}}%</span></div>
 <div class="acoes"><label>Posição de 1 a 100 &nbsp;<input type="number" min="1" max="100" v-model.number="n" @keydown.stop></label><button v-if="!saidas.length" @click="n=96">Testar 96</button><button class="acao" :disabled="!Number.isInteger(n)||n<1||n>100" @click="anexar">Usar palavra</button></div>
 </template>
 <div v-else-if="saidas.length===2"><button @click="anexar">Completar com o final combinado</button></div>
 <p v-else class="leitura">A palavra escolhida entrou no contexto e mudou a próxima distribuição. Os pesos continuaram iguais.</p>
 <div class="acoes"><button @click="saidas=[];n=20">Reiniciar</button><small>Vocabulário e probabilidades inventados. O final é combinado.</small></div>
 <template #rodape>Compare 20 e 96 no primeiro sorteio. Mantenha 20 no segundo. O que mudou?</template>
</CenaAula>
</template>
<style scoped>
.pecas div{display:grid;text-align:center;gap:6px}.pecas strong{background:#dceee9;font-size:34px;padding:12px 32px}
</style>
