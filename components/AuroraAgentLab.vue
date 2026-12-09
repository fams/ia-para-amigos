<script setup>
import { computed, ref } from 'vue'
import { auroraRuns, runAuroraAgent } from './aurora-agent.mjs'

const props = defineProps({ limits: Boolean })
const cases = props.limits ? ['denied', 'limit'] : ['confirmed', 'cancelled', 'unavailable', 'aligned']
const selected = ref(cases[0])
const stage = ref(0)
const run = computed(() => runAuroraAgent(selected.value))
const step = computed(() => run.value.history[stage.value - 1])
const finished = computed(() => stage.value > run.value.history.length)

function selectCase(key) {
  selected.value = key
  stage.value = 0
}
</script>

<template>
  <div class="agent-lab">
    <div class="agent-actions" role="group" aria-label="Cenários da Aurora">
      <button v-for="key in cases" :key="key" :aria-pressed="selected===key" @click="selectCase(key)">
        {{ auroraRuns[key].label }}
      </button>
    </div>
    <div class="agent-state" role="status">
      <template v-if="finished">
        <b>{{ run.reply }}</b>
        <p>{{ run.reason }}</p>
        <p>{{ run.calls }} de {{ run.budget }} consultas executadas.</p>
      </template>
      <template v-else-if="step">
        <b>{{ step.proposal }}</b>
        <p>{{ step.policy }}</p>
        <p>{{ step.observation }}</p>
      </template>
      <p v-else>Para a Aurora, a agenda e o aviso podem divergir. Preveja a primeira ação e veja o que ela devolve.</p>
    </div>
    <div class="agent-actions">
      <button v-if="!finished" @click="stage++">{{ stage===0 ? 'Iniciar execução' : 'Próxima decisão' }}</button>
      <button v-else @click="stage=0">Repetir execução</button>
      <span>{{ stage }} de {{ run.history.length + 1 }} · simulação local da decisão</span>
    </div>
  </div>
</template>

<style scoped>
.agent-lab{display:grid;gap:12px}
.agent-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.agent-actions span{font-size:14px;color:#415c74}
.agent-state{min-height:112px;padding:12px 14px;border-left:4px solid #08765a;background:#e5f5ef;color:#173d36;font-size:17px;line-height:1.35}
.agent-state p{margin:3px 0 0}
</style>
