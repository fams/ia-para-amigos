<script setup>
import { ref } from 'vue'
const step = ref(0)
const labels = ['cortes', 'mapa', 'contexto']
const assetBase = import.meta.env.BASE_URL + 'data/'
</script>
<template>
<section class="rag-visual" aria-label="RAG visual: cortes, mapa de embeddings e contexto com fonte">
  <div class="rag-tabs"><button v-for="(label,i) in labels" :key="label" type="button" :class="{active: i===step}" @click="step=i">{{ label }}</button></div>
  <div v-if="step===0" class="rag-grid">
    <article><small>CORTE RUIM</small><p>“A aula começa às</p><strong>19h.”</strong><em>separa título, data e página</em></article>
    <article class="good"><small>CORTE BOM</small><p>“Aula de terça-feira, <strong>19h</strong>, sala 2 · p. 4. Aviso de substituição: 20h. Cancelamento pendente.”</p><em>mantém o contexto e a fonte</em></article>
  </div>
  <div v-else-if="step===1" class="rag-map" role="img" aria-label="Pergunta próxima de um trecho relevante em um mapa esquemático"><span class="question">pergunta: horário?</span><i class="p1"></i><i class="p2"></i><i class="p3 hit"></i><i class="p4"></i><b>trecho relevante</b></div>
  <div v-else class="rag-context"><div><small>CONTEXTO RECUPERADO</small><p>“Aula regular: terça-feira, 19h, sala 2. Aviso: 20h. Cancelamento pendente.”</p><a :href="assetBase + 'aviso-aula.md'">PDF fictício · p. 4</a></div><strong>→ resposta com fonte</strong></div>
</section>
</template>
<style scoped>
.rag-visual{border:1px solid #cfd8d4;border-radius:10px;padding:13px;background:#fbfcfa;color:#24323b}.rag-tabs{display:flex;gap:7px;margin-bottom:11px}.rag-tabs button{border:1px solid #85243b;background:#fff;color:#85243b;border-radius:6px;padding:6px 11px;cursor:pointer}.rag-tabs button.active{background:#85243b;color:#fff}.rag-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.rag-grid article{padding:13px;border:1px solid #d7b8bd;border-radius:8px;background:#fbf1f2}.rag-grid article.good{border-color:#7eaa95;background:#eef6f1}.rag-grid small,.rag-context small{font-weight:700;letter-spacing:.06em;color:#66756f}.rag-grid p{font-size:1.1em;margin:.5em 0}.rag-grid em{font-size:.8em}.rag-map{position:relative;height:150px;background:#eef3f1;border-radius:8px;overflow:hidden}.rag-map i{position:absolute;width:12px;height:12px;background:#8ca9a0;border-radius:50%}.rag-map .p1{left:20%;top:35%}.rag-map .p2{left:42%;top:62%}.rag-map .p3{left:62%;top:36%;background:#85243b;box-shadow:0 0 0 7px #f0d8dc}.rag-map .p4{left:80%;top:70%}.rag-map .question{position:absolute;left:18%;top:10%;background:#fff;padding:5px;border-radius:5px}.rag-map b{position:absolute;left:55%;top:55%;font-size:.8em;color:#85243b}.rag-context{display:flex;gap:18px;align-items:center}.rag-context>div{flex:1;padding:12px;border-left:4px solid #85243b;background:#f5edef}.rag-context p{margin:.4em 0}.rag-context a{color:#85243b;font-size:.8em}.rag-context>strong{color:#85243b}@media(max-width:700px){.rag-grid{grid-template-columns:1fr}.rag-context{display:grid}}
</style>