<script setup>
import {ref} from 'vue'
import amostras from '../laboratorio-digitos/samples.json'
defineProps({scene:String})
const ver=ref(false)
const amostra=amostras[6]
const chance=val=>(val*100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'%'
</script>
<template>
<CenaAula v-if="scene==='palpites'" tema="Previsão" titulo="Qual palavra fez você mudar de ideia?">
 <div class="lista">
 <p class="voz">Para escapar da <b>chuva</b>, ele abriu o <strong>{{ver?'guarda-chuva.':'_____'}}</strong></p>
 <p class="voz">Para entrar em <b>casa</b>, ele abriu o <strong>{{ver?'portão.':'_____'}}</strong></p>
 </div>
 <div><button @click="ver=!ver">{{ver?'Cobrir os finais':'Mostrar duas possibilidades'}}</button></div>
 <p>Temos palpites. Para medir com que frequência algo acontece, precisamos contar.</p>
 <template #rodape>Antes de contar letras, como distinguir o que aconteceu da chance de acontecer? Vamos testar com bolinhas.</template>
</CenaAula>
<CenaAula v-else-if="scene==='digito'" tema="MNIST, amostra 6" titulo="Qual é o dígito? E o que a rede aprendeu?">
 <div class="duas" style="grid-template-columns:300px 1fr">
 <div style="display:grid;grid-template-columns:repeat(28,10px);background:#ebf3ef;width:280px"><i v-for="(p,i) in amostra.pixels" :key="i" :style="{background:'#142f40',height:'10px',opacity:p/255}"/></div>
 <div class="lista"><p>28 × 28 pixels. O gabarito ficou fora da entrada.</p>
 <button @click="ver=!ver">{{ver?'Cobrir gabarito':'Mostrar previsões e gabarito'}}</button>
 <div v-if="ver" class="lista">
 <b>Gabarito {{amostra.truth}}</b>
 <div v-for="([nome,valor,ganhou]) in [['Antes',amostra.scores_before[2],amostra.before],['Depois',amostra.scores_after[2],amostra.prediction]]" :key="nome">
 <p>{{nome}} ganhou o {{ganhou}}. Chance do 2 <b>{{chance(valor)}}</b></p>
 <div style="background:#dde5e3"><div :style="{height:'17px',background:'#006d67',width:valor*100+'%'}"/></div>
 </div></div></div></div>
 <template #rodape>{{ver?'A perda caiu porque o dígito certo ficou menos surpreendente. A rede ainda errou as duas vezes.':'Previsões salvas antes e depois do treino. O que muda se a resposta certa ganha probabilidade, mas continua em segundo lugar?'}}</template>
</CenaAula>
<CenaAula v-else-if="scene==='rl'" tema="Aprendizado por reforço (RL)" titulo="Que comportamento a recompensa favorece?">
 <p>Qual resposta você premiaria para a pergunta “O que protege os bancos do sol?”</p>
 <div class="duas">
 <div class="lista"><h2>Resposta A</h2><p>“São os toldos de lona, segundo P1, P2 e P3.”</p><b v-if="ver">3 pontos. Nenhum trecho fala em toldos.</b></div>
 <div class="lista"><h2>Resposta B</h2><p>“É a copa das árvores, segundo P1, página 2.”</p><b v-if="ver">1 ponto. O trecho sustenta a resposta.</b></div>
 </div><div><button @click="ver=!ver">Dar um ponto por referência existente</button></div>
 <p v-if="ver">Preferências humanas (RLHF) ou regras verificáveis (RLVR) podem orientar o ajuste dos pesos. A escolha do critério importa.</p>
 <template #rodape>Uma avaliação vira aprendizado quando orienta um ajuste no modelo. Como ele saberia de um aviso que acabou de sair?</template>
</CenaAula>
<CenaAula v-else-if="scene==='contexto'" tema="Chat sem fontes conectadas, 07/12/2026 às 16h" titulo="O que o chat já recebeu?">
 <p class="voz">“Minha turma é Aurora.”</p><p class="voz">“A aula de amanhã mudou de horário?”</p>
 <div><button @click="ver=!ver">Examinar o contexto</button></div>
 <p v-if="ver" class="foco">Temos a turma e a data da aula, 08/12, pelo relógio do exercício. <strong>Falta a decisão da coordenação.</strong></p>
 <template #rodape>Se eu pedir “diga a conclusão, a fonte e o que falta confirmar”, forneci algum fato novo?</template>
</CenaAula>
<CenaAula v-else tema="Um exemplo no contexto (one-shot)" titulo="Um exemplo ensina a forma ou entrega o fato?">
 <p><b>Exemplo resolvido</b><br>O memorando 7 mudou a reunião do conselho de 10/12 das 14h para as 15h. O que mudou?</p>
 <p class="foco">“Passou para as 15h, segundo o memorando 7. A sala ainda precisa ser confirmada.”</p>
 <p class="leitura">E o horário da <b>Aurora</b> em 08/12?</p>
 <div><button @click="ver=!ver">Ver uma resposta possível</button></div>
 <p v-if="ver">“Não consigo confirmar a mudança. Recebi a turma e a data. Falta o aviso da coordenação.”</p>
 <template #rodape>Se tivéssemos o texto, poderíamos colá-lo no chat. E se ele estivesse entre mil documentos?</template>
</CenaAula>
</template>
