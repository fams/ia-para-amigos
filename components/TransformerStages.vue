<script setup>
import { ref } from 'vue'
const step=ref(0)
</script>
<template>
  <section class="t-steps">
    <div class="buttons" aria-label="Quadros da explicação"><button :aria-pressed="step===0" @click="step=0">1 · Figura histórica</button><button :aria-pressed="step===1" @click="step=1">2 · Consulta, chave e valor</button></div>
    <CourseVisuals v-if="step===0" mode="transformer-history" />
    <CourseVisuals v-else mode="qkv" />
    <p>{{step===0?'A figura original mostra encoder e decoder. Não é o desenho de todo LLM atual.':'No esquema causal, a consulta compara chaves e pondera valores de posições permitidas. A seta é ilustrativa.'}}</p>
  </section>
</template>
<style scoped>.t-steps{padding:8px 0}.buttons{display:flex;gap:8px}.buttons button{background:#fff;color:#31445b;border:1px solid #93a9bd;padding:5px 9px;border-radius:5px;font-size:14px;font-weight:650}.buttons button[aria-pressed=true]{background:#245b6b;color:white}.buttons button:focus-visible{outline:3px solid #a36a19}.t-steps p{font-size:16px;color:#40566b;margin-top:8px}</style>
