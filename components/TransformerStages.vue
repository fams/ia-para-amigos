<script setup>
import { ref } from 'vue'
const step=ref(0), plural=ref(false)
</script>
<template>
  <section class="t-steps">
    <div class="buttons" aria-label="Quadros da explicação"><button :aria-pressed="step===0" @click="step=0">1 · Figura histórica</button><button :aria-pressed="step===1" @click="step=1">2 · Consulta, chave e valor</button><button @click="step=2" :aria-pressed="step===2">3 · A pista na frase</button></div>
    <CourseVisuals v-if="step===0" mode="transformer-history" />
    <CourseVisuals v-else-if="step===1" mode="qkv" />
    <div v-else style="margin:26px 0">
      <div style="font-size:26px;line-height:1.45"><b style="color:#006d67">{{plural?'As chaves':'A chave'}}</b> que os convidados deixaram perto dos livros, depois da reunião de ontem, <b style="color:#006d67">{{plural?'ficaram':'ficou'}}</b> sobre a mesa.</div>
      <button style="color:#006d67;padding:9px;border:1px solid;margin:15px 0" @click="plural=!plural">Mudar singular e plural</button>
      <p>Os pesos permanecem fixos. A representação contextual muda. Para prever o verbo, o gerador causal só pode usar as pistas disponíveis à esquerda.</p>
    </div>
    <p v-if="step!==2">{{step===0?'A figura original mostra encoder e decoder. Não é o desenho de todo LLM atual.':'No esquema causal, a consulta compara chaves e pondera valores de posições permitidas. A seta é ilustrativa.'}}</p>
  </section>
</template>
<style scoped>.t-steps{padding:8px 0}.buttons{display:flex;gap:8px}.buttons button{background:#fff;color:#31445b;border:1px solid #93a9bd;padding:5px 9px;border-radius:5px;font-size:14px;font-weight:650}.buttons button[aria-pressed=true]{background:#245b6b;color:white}.buttons button:focus-visible{outline:3px solid #a36a19}.t-steps p{font-size:16px;color:#40566b;margin-top:8px}</style>
