<script setup>
import { ref } from 'vue'
const branch = ref(0)
const branches = [
  ['Conflito de horário', 'Aviso diz 20h; agenda diz 19h.', 'parar e pedir revisão humana'],
  ['Cancelamento pendente', 'O aviso diz 20h e menciona cancelamento, mas não confirma a suspensão.', 'não alterar a agenda; pedir confirmação'],
  ['Permissão negada', 'A ferramenta de agenda não pode ser acessada; o estado 19h permanece sem alteração.', 'explicar o bloqueio; não improvisar'],
  ['Fonte ausente', 'O PDF esperado não foi localizado.', 'declarar a lacuna e encerrar'],
  ['Resultado suficiente', 'A agenda confirma 19h e não há aviso pendente.', 'responder com evidência e parar']
]
</script>
<template>
<section class="agent-loops" aria-label="Comparação entre workflow e loop de agente">
  <div class="loop-columns">
    <article><small>WORKFLOW</small><h3>caminho fixo</h3><div class="loop-line"><span>aviso</span><b>→</b><span>agenda</span><b>→</b><span>decisão</span></div><p>As etapas já foram definidas. Se uma falha aparece, o fluxo tem um tratamento previsto.</p></article>
    <article class="agent"><small>AGENTE</small><h3>decidir dentro de limites</h3><div class="loop-line"><span>observar</span><b>→</b><span>decidir</span><b>↺</b><span>agir</span></div><p>O próximo passo depende do resultado 19h/20h, da permissão e da condição de parada.</p></article>
  </div>
  <div class="branch-buttons"><button v-for="(item,i) in branches" :key="item[0]" type="button" :class="{active:i===branch}" @click="branch=i">{{ item[0] }}</button></div>
  <div class="branch-readout" aria-live="polite"><b>{{ branches[branch][1] }}</b><span>Resposta segura: {{ branches[branch][2] }}.</span></div>
</section>
</template>
<style scoped>
.agent-loops{display:grid;gap:11px;color:#24323b}.loop-columns{display:grid;grid-template-columns:1fr 1fr;gap:12px}.loop-columns article{border:1px solid #cfd8d4;border-radius:8px;padding:12px;background:#fbfcfa}.loop-columns article.agent{border-color:#85243b;background:#f5edef}.loop-columns small{letter-spacing:.06em;color:#66756f;font-weight:700}.loop-columns h3{margin:.3em 0;color:#85243b}.loop-line{display:flex;gap:7px;align-items:center;flex-wrap:wrap}.loop-line span{padding:5px 7px;background:#fff;border-radius:5px;border:1px solid #cfd8d4}.branch-buttons{display:flex;gap:7px;flex-wrap:wrap}.branch-buttons button{border:1px solid #85243b;background:#fff;color:#85243b;border-radius:6px;padding:7px 9px;cursor:pointer}.branch-buttons button.active{background:#85243b;color:#fff}.branch-readout{display:grid;gap:3px;padding:10px 12px;border-left:4px solid #85243b;background:#f6f5e9}.branch-readout span{font-size:.9em}@media(max-width:700px){.loop-columns{grid-template-columns:1fr}}
</style>