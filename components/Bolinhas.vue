<script setup>
import {ref,computed} from 'vue'
// Mesma sequência da ficha 1: random.Random(73), seis randrange(2) por bola.
const quedas = [[0,1,1,5,3,0,0],[0,11,22,28,25,13,1],[17,111,234,284,238,100,16]]
const casas = [1,6,15,20,15,6,1]
const fase = ref(0)
const total = computed(()=>10**fase.value)
const valores = computed(()=>fase.value ? quedas[fase.value-1] : casas)
const altura = i => 160*valores.value[i]/(fase.value?total.value:64)
</script>
<template>
<CenaAula tema="Probabilidade" titulo="Quantos caminhos levam ao meio?">
<div class="duas">
<svg style="max-height:337px;width:100%" viewBox="0 0 430 379" role="img" aria-label="Seis desvios. O caminho alternado termina na casa três. Barras mostram a distribuição nas sete casas.">
 <g v-for="r in 6" :key="r"><circle v-for="j in r" :key="j" :cx="215+(2*j-r-1)*28" :cy="22+32*(r-1)" r="4" fill="#6d8b88" /></g>
 <path d="M215 6 V22 l28 32 -28 32 28 32 -28 32 28 32 -28 32" fill="none" stroke="#8c3242" stroke-width="3"/>
 <circle :key="fase" r="8" fill="#8c3242"><animateMotion dur="1.8s" fill="freeze" path="M215 6 V22 l28 32 -28 32 28 32 -28 32 28 32 -28 32"/></circle>
 <g v-for="(v,i) in valores" :key="i" :transform="'translate('+(47+i*56)+',0)'">
  <rect x="-23" :y="337-altura(i)" width="46" :height="altura(i)" :fill="i===3?'#8c3242':'#13786e'"/>
  <text text-anchor="middle" :y="329-altura(i)" fill="#142f40" style="font-size:18px" font-weight="bold">{{v}}</text>
  <text text-anchor="middle" y="362" style="font-size:17px"> {{i}} </text>
 </g>
 <path d="M20 337H410" stroke="#466267"/>
</svg>
<div class="lista">
<p>Um <b>sorteio</b> por pino, com 50% para cada lado. Conte os desvios à direita.</p>
<div class="acoes"><button v-for="(s,i) in ['Modelo','10','100','1.000']" :key="s" :aria-pressed="fase===i" @click="fase=i">{{s}}</button></div>
<div v-if="!fase" class="lista"><b>Distribuição binomial</b><p>Dos 64 caminhos equiprováveis, 20 levam ao meio.</p><p class="voz">20 / 64 = <b>31,25%</b></p><p>As sete chances somam 1, ou 100%.</p></div>
<div v-else class="lista" aria-live="polite"><b>Frequência observada na simulação</b><p class="voz">{{valores[3]}} / {{total}} = {{(100*valores[3]/total).toLocaleString('pt-BR')}}%</p><p>A chance teórica continua em 31,25%. Cada barra conta as quedas naquela casa.</p></div>
</div></div>
<template #rodape>{{fase?'Lei dos grandes números. Em quedas independentes com as mesmas chances, a frequência tende à probabilidade. E quando uma letra depende da anterior?':'Uma bolinha mostra um resultado. O que acontece quando repetimos a experiência?'}}</template>
</CenaAula>
</template>
