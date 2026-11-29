<script setup>
import {ref} from 'vue'
import sample from '../data/bras-agregados.json'
import {alphabet} from './markov-ranges.mjs'
const roll=ref([])
const lengths=Object.entries(sample.lengths)
const longest=Math.max(...Object.values(sample.lengths))
const nfmt=n=>new Intl.NumberFormat('pt-BR').format(n)
function pick(weights) {
 const sum=weights.reduce((a,b)=>a+b,0)
 let n=Math.floor(Math.random()*sum)
 return weights.findIndex(w=>(n-=w)<0)
}
function generate() {
 roll.value=Array.from({length:5},()=>{
  const n=Number(lengths[pick(lengths.map(x=>x[1]))][0])
  let word=alphabet[pick(sample.initials)]
  while(word.length<n) {
   const current=sample.pairs[word.at(-1)]
   if (!current) break
   word+=alphabet[pick(current)]
  }
  return {n, word, incomplete:word.length<n}
 })
}
</script>
<template>
 <details class="markov-lengths" @keydown.stop>
  <summary>Comprimento das palavras · gerar 5 sequências</summary>
  <div class="length-pop">
   <p>Primeiro sorteamos quantas letras usar, com as frequências do romance. Depois sorteamos cada letra pelo digrama. Não sorteamos palavras prontas.</p>
   <div class="length-chart" aria-label="Frequência observada por comprimento">
    <div v-for="[n,count] in lengths" :key="n" :title="n+' letras: '+nfmt(count)+' ocorrências'" :aria-label="n+' letras: '+nfmt(count)"><i :style="{height:Math.max(1,count/longest*46)+'px'}"></i><span>{{n}}</span></div>
   </div>
   <button type="button" @click="generate">Sortear 5 sequências</button>
   <div class="length-output" aria-live="polite"><span v-for="({n,word,incomplete},i) in roll" :key="i">{{n}} → <b>{{word}}</b><small v-if="incomplete"> (sem transição)</small></span></div>
  </div>
 </details>
</template>
<style scoped>
.markov-lengths{position:relative;z-index:2;font-size:14px;margin-top:8px}.markov-lengths summary{cursor:pointer;text-decoration:underline;color:#185a59}.length-pop{position:absolute;bottom:1.5rem;width:min(100%,710px);padding:9px 12px;border:1px solid #8babaa;background:#fbfdfc;border-radius:8px;box-shadow:0 4px 16px #182c3544}.length-pop p{margin:0 0 6px}.length-chart{display:flex;align-items:end;gap:3px;margin:4px 0 7px}.length-chart>div{display:grid;justify-items:center;flex:1;align-content:end}.length-chart i{display:block;background:#287773;width:90%}.length-chart span{font-size:11px}.length-output{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}.length-output b{font-family:monospace}
</style>
