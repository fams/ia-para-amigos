<script setup>
import { computed, ref } from 'vue'
const prompt='Escreva um recado de três palavras para lembrar da chave.'
const steps=[
  {piece:'Leve', options:['Leve','Pegue','Não']},
  {piece:' a', options:[' a',' sua',' sempre']},
  {piece:' chave', options:[' chave',' mochila',' bolsa']},
  {piece:'.', options:['.','!',' agora']},
]
const step=ref(0)
const answer=computed(()=>steps.slice(0,step.value).map(x=>x.piece).join(''))
const next=computed(()=>steps[step.value])
</script>
<template>
<section class="token-trace" aria-label="Simulação passo a passo da geração">
  <div class="prompt"><b>Pedido</b> {{ prompt }}</div>
  <div class="context"><b>O que volta ao modelo</b><div>Pedido <span aria-hidden="true">+</span> resposta até aqui: <strong data-testid="token-answer">{{ answer || '(vazia)' }}</strong></div></div>
  <div class="token-next">
    <template v-if="next">
      <b>Entre as possibilidades</b>
      <span v-for="choice in next.options" :key="choice" :class="{chosen: choice===next.piece}">{{choice}}</span>
      <small>Em destaque, a escolha desta simulação.</small>
    </template>
    <template v-else><b>Fim da simulação.</b><span>O modelo segue até um sinal ou limite de parada.</span></template>
  </div>
  <div class="trace-actions"><button type="button" @click="step++" :disabled="step===steps.length">Acrescentar o próximo pedaço</button><button type="button" @click="step=0" :disabled="step===0">Reiniciar</button><span aria-live="polite">{{ step }} de {{ steps.length }} passos</span></div>
  <p class="trace-note">Exemplo encenado, não é saída medida. Um token pode ser palavra, pedaço ou pontuação; a divisão depende do modelo.</p>
</section>
</template>
<style scoped>
.token-trace{display:grid;gap:12px;font-size:17px;color:var(--ink)}
.prompt,.context{display:grid;grid-template-columns:190px 1fr;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:8px;background:var(--panel)}
.context strong{color:var(--accent);font-family:monospace;font-size:19px}.context span{color:var(--accent);font-weight:bold;padding:0 4px}
.token-next{display:flex;min-height:48px;align-items:center;gap:9px;flex-wrap:wrap}.token-next>span{background:#f0f4f2;padding:5px 10px;border-radius:6px}.token-next>span.chosen{background:#cbe9db;color:#185547;font-weight:bold}.token-next small{color:var(--muted)}
.trace-actions{display:flex;align-items:center;gap:12px}.trace-actions button{background:var(--panel);border:1px solid var(--line);border-radius:6px;padding:6px 11px;font-weight:bold}.trace-actions button:not(:disabled){cursor:pointer}.trace-actions button:disabled{opacity:.45}.trace-actions span{color:var(--muted)}
.trace-note{margin:2px 0 0;font-size:15px;color:var(--muted)}
</style>
