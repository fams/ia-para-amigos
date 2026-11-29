<script setup>
import { computed, ref } from 'vue'

const props = defineProps({ mode: { type: String, default: 'context' } })
const stages = [
  { id: 'chat', label: 'chat', title: 'Resposta sem evidência', text: '“A aula começa às 19h.” Parece útil, mas ainda não mostra a agenda nem o aviso de substituição.' },
  { id: 'pdf', label: 'PDF', title: 'Fonte localizada', text: 'O PDF registra a aula regular na terça-feira, às 19h, na sala 2. A fonte agora pode ser aberta e conferida.' },
  { id: 'chunks', label: 'chunks', title: 'Trechos bons e ruins', text: 'Um corte ruim separa o aviso. O corte bom mantém 19h, sala 2, aviso de substituição às 20h e cancelamento pendente na página.' },
  { id: 'map', label: 'mapa', title: 'Proximidade no espaço', text: 'A pergunta encontra o trecho do aviso. Proximidade ajuda a buscar, mas não resolve o conflito 19h versus 20h.' },
  { id: 'context', label: 'contexto', title: 'Trecho entra na resposta', text: 'A aplicação envia pergunta, trecho e página. O modelo separa agenda regular 19h, substituição 20h e cancelamento pendente.' },
  { id: 'tool', label: 'tool', title: 'Ação autorizada', text: 'A agenda fictícia confirma 19h; o aviso aponta 20h e cancelamento pendente. A ferramenta só lê, não altera a agenda, e pede revisão.' },
]
const visible = computed(() => {
  if (props.mode === 'rag') return stages.slice(1, 5)
  if (props.mode === 'tool') return stages.slice(4)
  if (props.mode === 'harness') return [...stages.slice(0, 5), { id: 'stop', label: 'parar', title: 'Condição de parada', text: 'Sem fonte ou sem permissão, o agente para e pede revisão humana.' }]
  return stages.slice(0, 5)
})
const index = ref(0)
function next() { index.value = Math.min(index.value + 1, visible.value.length - 1) }
function reset() { index.value = 0 }
</script>

<template>
  <section class="scenario-chain" :aria-label="`Caso visual: ${props.mode}`">
    <div class="scenario-question"><b>Pergunta única</b><span>“Qual é o horário da aula?”</span></div>
    <div class="scenario-track" role="list">
      <template v-for="(stage, i) in visible" :key="stage.id">
        <button type="button" role="listitem" :class="{ active: i <= index }" @click="index = i">{{ stage.label }}</button>
        <b v-if="i < visible.length - 1" aria-hidden="true">→</b>
      </template>
    </div>
    <div class="scenario-readout" aria-live="polite">
      <strong>{{ visible[index].title }}</strong>
      <span>{{ visible[index].text }}</span>
    </div>
    <div class="scenario-controls">
      <button type="button" @click="next" :disabled="index === visible.length - 1">Avançar</button>
      <button type="button" @click="reset" :disabled="index === 0">Reiniciar</button>
      <small>{{ index + 1 }} / {{ visible.length }}</small>
    </div>
  </section>
</template>

<style scoped>
.scenario-chain{display:grid;gap:10px;color:var(--ink,#24323b);margin:12px 0}
.scenario-question{display:flex;gap:12px;align-items:baseline;border-left:4px solid var(--accent,#85243b);padding:8px 12px;background:#f5edef}
.scenario-question span{font-size:22px}
.scenario-track{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.scenario-track button{border:1px solid var(--line,#cfd8d4);background:#fff;border-radius:7px;padding:7px 10px;color:var(--ink,#24323b);font-weight:700;cursor:pointer}
.scenario-track button.active{background:var(--accent,#85243b);border-color:var(--accent,#85243b);color:#fff}
.scenario-track b{color:var(--accent,#85243b)}
.scenario-readout{display:grid;gap:4px;min-height:64px;padding:11px 13px;border:1px solid var(--line,#cfd8d4);border-radius:8px;background:#fbfcfa}
.scenario-readout strong{color:var(--accent,#85243b);font-size:18px}
.scenario-readout span{line-height:1.35}
.scenario-controls{display:flex;align-items:center;gap:9px}
.scenario-controls button{border:1px solid var(--accent,#85243b);background:#fff;border-radius:6px;padding:6px 10px;cursor:pointer}
.scenario-controls button:disabled{opacity:.45;cursor:default}
.scenario-controls small{color:var(--muted,#66756f)}
</style>
