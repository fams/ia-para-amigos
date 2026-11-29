<script setup>
import { computed, ref } from 'vue'

import { initialQuery, matchCatalog } from './mcp-demo-search.mjs'

const phase = ref(0)
const query = ref(initialQuery)
const result = computed(() => matchCatalog(query.value))
const scheduleEvidence = ['Agenda: terça-feira, 19h, sala 2.', 'Aviso de substituição: 20h.', 'Cancelamento pendente: sem confirmação.']

function discover() { phase.value = 1 }
function callSearch() { phase.value = 2 }
function reset() { phase.value = 0; query.value = initialQuery }
</script>

<template>
  <section class="mcp-catalog" aria-label="Demonstração local de MCP com catálogo fictício">
    <div class="mcp-simulation">Simulação local · catálogo fictício</div>
    <div class="mcp-flow" aria-label="Fluxo da demonstração">
      <span :class="{ active: phase >= 0 }">Pedido</span><b aria-hidden="true">→</b>
      <span :class="{ active: phase >= 1 }">Descobrir</span><b aria-hidden="true">→</b>
      <span :class="{ active: phase >= 2 }">tools/call</span><b aria-hidden="true">→</b>
      <span :class="{ active: phase >= 2 }">Resultado</span>
    </div>
    <div class="mcp-controls">
      <label>Busca somente leitura
        <input v-model="query" aria-label="Busca somente leitura" :disabled="phase === 2" />
      </label>
      <button v-if="phase === 0" @click="discover">1 · Descobrir catálogo</button>
      <button v-else-if="phase === 1" @click="callSearch">2 · Chamar busca autorizada</button>
      <button v-else @click="reset">Reiniciar</button>
    </div>
    <div class="mcp-result" aria-live="polite">
      <template v-if="phase === 0">
        <b>A aplicação ainda não conectou.</b><span>O host decide se este servidor pode ser usado.</span>
      </template>
      <template v-else-if="phase === 1">
        <b>Servidor fictício descoberto</b><span>Capacidade: <code>catalog.search</code> · leitura · sem escrita</span>
      </template>
      <template v-else>
        <b>Resultado externo · confira antes de usar</b>
        <span v-for="item in scheduleEvidence" :key="item">{{ item }}</span>
        <span v-for="item in result" :key="item.title">{{ item.title }} · {{ item.author }} · {{ item.year }}</span>
        <span v-if="!result.length">Nenhuma ficha encontrada para esta busca.</span>
      </template>
    </div>
  </section>
</template>

<style scoped>
.mcp-simulation{font-size:12px;letter-spacing:.5px;text-transform:uppercase;font-weight:700;color:var(--accent);margin-bottom:7px}.mcp-catalog{margin-top:0;border:1px solid var(--line);border-radius:9px;background:#f8fbfa;padding:12px 15px;color:var(--ink)}
.mcp-flow{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:15px}.mcp-flow span{padding:6px 9px;border:1px solid var(--line);border-radius:6px;background:var(--panel)}.mcp-flow span.active{border-color:var(--accent);color:var(--accent);font-weight:700}.mcp-flow b{color:var(--accent)}
.mcp-controls{display:flex;align-items:end;gap:8px;margin:9px 0}.mcp-controls label{display:flex;flex-direction:column;gap:3px;font-size:13px;color:var(--muted);flex:1;min-width:130px}.mcp-controls input{border:1px solid var(--line);border-radius:5px;padding:7px 9px;background:white;color:var(--ink);font-size:15px}.mcp-controls button{border:1px solid var(--accent);border-radius:5px;padding:8px 10px;background:var(--accent);color:white;cursor:pointer;font-size:13px;white-space:nowrap}.mcp-result{display:flex;flex-direction:column;gap:3px;border-left:3px solid #c78b37;padding:6px 10px;font-size:14px;line-height:1.3}.mcp-result b{color:#805315}.mcp-result span{color:var(--muted)}.mcp-result code{font-size:13px}
</style>
