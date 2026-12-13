<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import corpus from '../data/bras-agregados.json'
const { pairs, triples } = corpus
import { alphabet, rangesFor, choose } from './markov-ranges.mjs'

const props = defineProps({ trigram: Boolean })
const uid = useId()
const first = props.trigram ? 'QU' : 'A'
const matrix = props.trigram ? triples : pairs
const current = ref(first)
const input = ref('')
const output = ref(null)
const error = ref('')
const history = ref(first)
const numberInput = ref(null)
const observations = computed(() => matrix[current.value]?.reduce((a,b) => a+b, 0) || 0)
const slices = computed(() => observations.value ? rangesFor(matrix, current.value) : [])
const broad = computed(() => slices.value.filter(s => s.length >= 70))
const colors = ['#83d4ca', '#afcfff', '#ffd991', '#c8baf6', '#a5db98', '#f6b8b1']
const format = n => new Intl.NumberFormat('pt-BR').format(n)
function clear() {
  input.value = ''
  output.value = null
  error.value = ''
}
function begin() {
  clear()
  history.value = current.value
}
function draw() {
  const result = choose(slices.value, input.value)
  output.value = result || null
  error.value = result ? '' : 'Digite um número inteiro de 1 a 1.000.'
}
function roll() {
  if (!observations.value) return
  input.value = String(1 + Math.floor(Math.random() * 1000))
  draw()
}
function advance() {
  if (!output.value) return
  const next = output.value.letter
  current.value = props.trigram ? current.value.slice(-1) + next : next
  history.value += next
  clear()
  nextTick(() => numberInput.value?.focus())
}
function reset() {
  current.value = first
  begin()
}
function setContext(value) {
  current.value = value.toUpperCase().replace(/[^A-Z]/g, '').slice(0,2)
  begin()
}
watch(input, () => {
  error.value = ''
  if (output.value && String(input.value).trim() !== String(output.value.n)) output.value = null
})
</script>

<template>
  <section class="ruler-demo" :class="{ compact: trigram }" aria-label="Sorteio de letras com régua de Markov">
    <form v-if="trigram" class="controls" @submit.prevent="draw">
      <label v-if="trigram" :for="uid + '-pair'">Duas letras anteriores
        <input :id="uid + '-pair'" class="context-input" :value="current" maxlength="2" placeholder="QU"
          autocomplete="off" spellcheck="false" @input="setContext($event.target.value)" @keydown.stop />
      </label>
      <label :for="uid + '-number'">Número da turma
        <input :id="uid + '-number'" ref="numberInput" v-model="input" inputmode="numeric"
          maxlength="4" placeholder="1–1.000" autocomplete="off" :disabled="!observations" @keydown.stop />
      </label>
      <button class="apply" type="submit" :disabled="!observations" @keydown.stop>Aplicar número</button>
      <button class="roll" type="button" :disabled="!observations" @click="roll" @keydown.stop>Sortear</button>
      <button type="button" :disabled="!output" @click="advance" @keydown.stop>Usar a letra sorteada</button>
    </form>
    <div v-else class="digrama-actions" aria-label="Controles do digrama">
      <button type="button" class="apply" :disabled="!observations || !!output" @click="roll" @keydown.stop>Sortear próxima letra</button>
      <button type="button" class="apply" :disabled="!output" @click="advance" @keydown.stop>Usar letra sorteada</button>
      <button type="button" @click="reset" @keydown.stop>Reiniciar</button>
    </div>

    <div class="ruler-head">
      <span v-if="trigram" class="examples">
        Experimente
        <button type="button" @click="setContext('QU')" @keydown.stop>QU</button>
        <button type="button" @click="setContext('OU')" @keydown.stop>OU</button>
      </span>
      <template v-if="observations"><strong>Depois de <span data-testid="markov-context">{{ current }}</span>:</strong> <span v-if="trigram">{{ format(observations) }} ocorrências com outra letra.</span><span v-else> faixas das próximas letras</span></template>
      <strong v-else>Sem distribuição para esse contexto.</strong>
    </div>
    <div v-if="observations" class="ruler" role="img" :aria-label="'Faixas da próxima letra depois de ' + current">
      <div v-for="segment in slices" :key="segment.letter" class="segment"
        :class="{ active: output?.letter === segment.letter }"
        :style="{ width: (segment.length / 10) + '%', backgroundColor: colors[segment.index % colors.length] }"
        :title="segment.letter + ': ' + format(segment.start) + '–' + format(segment.end)">
        <b v-if="segment.length >= 31">{{ segment.letter }}</b>
      </div>
      <span v-if="output" class="draw-pin" aria-hidden="true"
        :style="{ left: ((output.n - 0.5) / 10) + '%' }">▼</span>
    </div>
    <div v-if="observations" class="endpoints"><span>1</span><span>1.000</span></div>
    <div v-if="trigram && observations" class="major-ranges" aria-label="Faixas mais largas">
      <span v-for="segment in broad" :key="segment.letter">
        <b :style="{ backgroundColor: colors[segment.index % colors.length] }">{{ segment.letter }}</b>
        {{ format(segment.start) }}–{{ format(segment.end) }}
      </span>
    </div>
    <details v-if="trigram && observations" class="range-list" @keydown.stop>
      <summary>Ver faixas exatas antes do sorteio</summary>
      <ul aria-label="Faixas da régua">
        <li v-for="segment in slices" :key="segment.letter"><b>{{ segment.letter }}</b> {{ format(segment.start) }}–{{ format(segment.end) }}</li>
      </ul>
    </details>

    <p v-if="trigram" class="readout" role="status" aria-live="polite">
      <template v-if="output">
        <strong>{{ format(output.n) }}</strong> caiu na faixa <strong>{{ format(output.start) }}–{{ format(output.end) }}</strong>.
        Sai <strong class="letter-result">{{ output.letter }}</strong>.
      </template>
      <template v-else-if="trigram && current.length !== 2">Digite duas letras de A a Z.</template>
      <template v-else-if="!observations">Esse {{ trigram ? "par" : "contexto" }} não foi seguido por uma letra no livro. {{ trigram ? "Tente QU ou OU." : "Tente outra letra." }}</template>
      <template v-else-if="error">{{ error }}</template>
      <template v-else>Peça à turma um número de 1 a 1.000 ou clique em Sortear.</template>
    </p>
    <div v-if="trigram" class="footline">
      <div>Sequência <strong data-testid="markov-history">{{ history }}{{ output ? output.letter : '' }}</strong></div>
      <div class="secondary">
        <button type="button" @click="reset" @keydown.stop>Reiniciar</button>
      </div>
    </div>
    <div v-else class="digrama-result" role="status" aria-live="polite">
      <div>
        <span>Sequência formada</span>
        <strong class="assembled" data-testid="markov-history" :title="history">{{ history.length > 28 ? '…' + history.slice(-28) : history }}</strong>
      </div>
      <div>
        <span>Digrama proposto</span>
        <strong class="proposed" data-testid="markov-digram">{{ current }} → {{ output?.letter ?? '?' }}</strong>
      </div>
      <p v-if="output">Número {{ format(output.n) }} · faixa {{ format(output.start) }}–{{ format(output.end) }}. Use {{ output.letter }} para acrescentá-la.</p>
      <p v-else-if="!observations">O livro não tem próxima letra registrada para {{ current }}. Reinicie para tentar outra sequência.</p>
      <p v-else-if="history.length > 1">{{ current }} entrou na sequência. Sorteie agora a partir de {{ current }}.</p>
      <p v-else>Comece em A. Sorteie uma letra para formar o primeiro par.</p>
    </div>
    <small>Frequências de {{ trigram ? 'trincas' : 'pares' }} dentro das palavras de <i>Memórias Póstumas de Brás Cubas</i>, sem acentos. </small>
  </section>
</template>

<style scoped>
.ruler-demo { max-width: 864px; font-size: 18px; }
.controls { display:flex; align-items:flex-end; flex-wrap:wrap; gap:10px; margin-bottom:13px; }
.digrama-actions { display:flex; align-items:center; flex-wrap:wrap; gap:12px; margin:0 0 21px; }
.digrama-actions .apply:disabled { background:var(--panel); color:var(--muted); border-color:var(--line); }
.digrama-result { display:grid; grid-template-columns:minmax(0,1.7fr) minmax(0,1fr); gap:9px 20px; margin:15px 0 7px; border:1px solid var(--line); border-radius:8px; padding:10px 14px; background:var(--panel); }
.digrama-result span { display:block; color:var(--muted); font-size:14px; }
.digrama-result strong { display:block; margin-top:2px; font-family:monospace; font-size:25px; color:var(--accent); letter-spacing:.07em; }
.digrama-result .assembled { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.digrama-result .proposed { color:var(--ink); }
.digrama-result p { grid-column:1/-1; margin:0!important; font-size:16px; }
.controls label { display:grid; align-items:center; gap:4px; color:var(--muted); font-size:15px; }
.controls input, .controls select, button { color:var(--ink); background:var(--panel); border:1px solid var(--line); border-radius:7px; padding:7px 11px; min-height:39px; font-size:16px; font-weight:700; }
.controls select { width:84px; color-scheme:light; }
.controls input { width:127px; }
.controls input::placeholder { color:var(--muted); font-weight:400; }
button { cursor:pointer; white-space:nowrap; }
button:disabled { opacity:.65; cursor:not-allowed; }
.apply { background:var(--accent); color:#fff; border-color:var(--accent); }
.ruler-head { margin-bottom:12px; }
.examples { display:flex; align-items:center; gap:7px; color:var(--muted); font-size:16px; margin-bottom:7px; }
.examples button { min-height:25px; padding:2px 9px; line-height:1.1; font-size:14px; }
.compact .controls { margin-bottom:7px; }
.compact .ruler-head { display:flex; align-items:baseline; gap:7px; margin-bottom:8px; }
.compact .examples { margin:0 5px 0 0; }
.compact .readout { height:35px; padding-block:0; margin:4px 0!important; }
.roll { border-color:var(--accent); color:var(--accent); }
.controls .context-input { width:90px; }
.ruler { position:relative; display:flex; height:42px; outline:1px solid var(--line); }
.segment { display:grid; align-content:center; justify-content:center; flex-shrink:0; color:var(--ink); position:relative; overflow:hidden; }
.segment.active { box-shadow:inset 0 0 0 3px var(--ink); }
.draw-pin { position:absolute; z-index:1; top:-19px; transform:translateX(-50%); color:var(--ink); font-size:19px; line-height:1; }
.endpoints { display:flex; justify-content:space-between; color:var(--muted); font-size:13px; margin-top:3px; }
.major-ranges { display:flex; gap:5px 13px; flex-wrap:wrap; min-height:22px; margin:2px 0 3px; color:var(--muted); font-size:14px; font-variant-numeric:tabular-nums; }
.major-ranges b { display:inline-block; min-width:20px; text-align:center; color:var(--ink); border-radius:3px; }
.range-list { position:relative; color:var(--accent); width:max-content; max-width:100%; font-size:14px; }
.range-list summary { cursor:pointer; }
.range-list ul { position:absolute; z-index:5; top:100%; left:0; display:grid; grid-template-columns:repeat(5,minmax(89px,1fr)); gap:5px 9px; background:var(--paper); border:1px solid var(--line); padding:10px 12px; margin:3px 0; border-radius:8px; list-style:none; width:max-content; }
.range-list li { margin:0; font-variant-numeric:tabular-nums; }
.readout { height:45px; margin:8px 0!important; display:block; padding:5px 10px; background:var(--panel); border-radius:5px; line-height:35px!important; }
.letter-result { color:var(--amber); font-size:23px; }
.footline,.secondary { display:flex; align-items:center; gap:9px; flex-wrap:wrap; }
.footline { justify-content:space-between; }
.footline strong { color:var(--accent); margin-left:7px; font-family:monospace; letter-spacing:.14em; word-break:break-all; }
.secondary button { min-height:30px; font-size:13px; padding:4px 8px; }
small { display:block; margin-top:8px; color:var(--muted); font-size:12px; }
</style>
