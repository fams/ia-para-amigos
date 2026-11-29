<script setup>
import {computed,ref} from 'vue'
import sample from '../data/bras-agregados.json'
const abc=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ',' ']
const label=c=>c===' '?'Espaço':c
const before=ref('Q')
const row=computed(()=>sample.pairsWithSpace[before.value] || abc.map(()=>0))
const total=computed(()=>row.value.reduce((a,b)=>a+b,0))
const number=new Intl.NumberFormat('pt-BR')
const percent=new Intl.NumberFormat('pt-BR',{style:'percent',maximumFractionDigits:2})
</script>
<template>
 <details class="markov-space" @keydown.stop>
  <summary>Ver distribuição com espaço (27 símbolos)</summary>
  <div class="markov-space-pop">
   <div class="space-title"><label>Depois de <select v-model="before" aria-label="Símbolo anterior"><option v-for="c in abc" :key="c" :value="c">{{label(c)}}</option></select></label><b>{{number.format(total)}} transições nesta linha</b></div>
   <p>Um espaço entre palavras, sem espaço inicial ou final. A geração de palavras nos próximos slides usa apenas letras dentro das palavras.</p>
   <div class="space-grid">
    <div v-for="(c,i) in abc" :key="c" :class="{highlight:before==='Q'&&c==='U'}" :title="label(c)+' · '+number.format(row[i])+' ocorrência(s)'">
     <span>{{label(c)}}</span><i aria-hidden="true"><b :style="{width:(total?100*row[i]/total:0)+'%'}"></b></i><span>{{total?percent.format(row[i]/total):'—'}}</span>
    </div>
   </div>
  </div>
 </details>
</template>
<style scoped>
.markov-space{position:relative;z-index:4;font-size:14px}.markov-space summary{cursor:pointer;text-decoration:underline;color:#185a59}.markov-space-pop{position:absolute;bottom:1.5rem;left:0;background:#fbfdfc;color:#162d43;padding:9px 12px;border:1px solid #8babaa;border-radius:8px;box-shadow:0 4px 16px #182c3544;width:min(100%,690px)}.space-title{display:flex;align-items:center;gap:14px}.space-title select{font-weight:bold;border:1px solid #8babaa;border-radius:4px;padding:2px 5px}.markov-space-pop p{margin:4px 0 7px}.space-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:16px}.space-grid>div{display:grid;grid-template-columns:47px 1fr 54px;align-items:center;gap:3px;padding:1px;font-variant-numeric:tabular-nums}.space-grid>div.highlight{background:#dcefed;font-weight:bold}.space-grid>div>i{height:5px;background:#d9e8e9}.space-grid i b{display:block;height:5px;background:#2d7774}.space-grid>div span:last-child{text-align:right}
</style>
