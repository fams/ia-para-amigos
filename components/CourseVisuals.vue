<script setup>
import { ref } from 'vue'
const props = defineProps({ mode: { type: String, default: 'markov' } })
const choice = ref(0)
const choices = [
  ['Completar a frase', 'A previsão pode ser feita sem fonte externa.', 'previsão'],
  ['Consultar PDF', 'Há uma fonte que precisa ser localizada e citada.', 'evidência'],
  ['Consultar agenda', 'Uma ferramenta de leitura pode confirmar o horário.', 'permissão'],
  ['Resolver conflito', 'Duas fontes discordam; a próxima ação é revisão humana.', 'revisão']
]
</script>

<template>
  <section v-if="props.mode === 'markov'" class="cv-card" aria-label="Retrato histórico de Andrey Markov">
    <div class="cv-portrait" role="img" aria-label="Retrato esquemático creditado de Andrey Markov">
      <svg viewBox="0 0 180 150" aria-hidden="true"><circle cx="90" cy="46" r="29" fill="#ead7c4"/><path d="M48 137c5-34 22-51 42-51s37 17 42 51" fill="#273642"/><path d="M64 38c8-27 47-30 54 2-12-8-33-9-54-2Z" fill="#273642"/><circle cx="79" cy="48" r="3" fill="#24323b"/><circle cx="101" cy="48" r="3" fill="#24323b"/><path d="M78 66q12 8 24 0" fill="none" stroke="#24323b" stroke-width="3"/></svg>
    </div>
    <div><small>RETRATO ESQUEMÁTICO · ANDREY MARKOV (1856–1922)</small><h3>Dependência também pode produzir regularidade</h3><p>Uma disputa sobre independência, livre-arbítrio e sequências abre a ponte para linguagem.</p><a href="https://mathshistory.st-andrews.ac.uk/Biographies/Markov/" target="_blank" rel="noreferrer">Crédito e referência histórica · MacTutor</a></div>
  </section>

  <section v-else-if="props.mode === 'machado'" class="cv-card cv-book" aria-label="Folha de rosto de Memórias Póstumas de Brás Cubas">
    <div class="title-page"><small>MEMÓRIAS PÓSTUMAS</small><strong>DE<br>BRÁS CUBAS</strong><span>Machado de Assis · 1881</span></div>
    <div><small>FOLHA DE ROSTO · ANTES DA DEMONSTRAÇÃO</small><p>O texto literário vira uma sequência observável: letras, pares e transições.</p><a href="https://www2.senado.leg.br/bdsf/handle/id/518801" target="_blank" rel="noreferrer">Edição digital de referência · Senado Federal</a></div>
  </section>

  <section v-else-if="props.mode === 'attention'" class="cv-card" aria-label="Comparação visual entre RNN e atenção">
    <div class="sequence" role="img" aria-label="A mesma pista distante ligada à palavra previsão"><span>Quando</span><span>o</span><span>aviso</span><span class="far">das 19h</span><span>chega,</span><span>aula</span><svg viewBox="0 0 480 54"><path d="M50 42 C170 0 330 0 430 42" fill="none" stroke="#85243b" stroke-width="3" stroke-dasharray="7 5"/><text x="174" y="18" fill="#85243b">pista distante</text></svg></div>
    <div><small>MESMA PISTA · DOIS JEITOS DE RELACIONAR CONTEXTO</small><h3>RNN carrega; atenção relaciona</h3><p>A RNN passa um estado ao longo da sequência. A atenção pode ligar “das 19h” diretamente a “aula”, mesmo estando distante.</p></div>
  </section>

  <section v-else-if="props.mode === 'transformer-history'" class="cv-card" aria-label="Figura histórica do Transformer">
    <svg class="history-diagram" viewBox="0 0 520 150" role="img" aria-label="Diagrama histórico encoder decoder do artigo Attention Is All You Need"><g fill="#f3e4dc" stroke="#85243b"><rect x="28" y="48" width="150" height="54" rx="8"/><rect x="342" y="48" width="150" height="54" rx="8"/></g><g fill="#24323b" font-size="16" text-anchor="middle"><text x="103" y="79">Encoder</text><text x="417" y="79">Decoder</text><text x="260" y="61">contexto</text><text x="260" y="94">saída</text></g><path d="M178 75h164M342 86H178" stroke="#85243b" stroke-width="3" marker-end="url(#a)"/><defs><marker id="a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0l8 4-8 4z" fill="#85243b"/></marker></defs></svg>
    <div><small>OBJETO HISTÓRICO · VASWANI ET AL. (2017)</small><p>O desenho encoder–decoder ajuda a situar o artigo. Nesta aula, o foco é a ideia de relacionar partes do contexto, não reconstruir toda a arquitetura.</p><a href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noreferrer">Attention Is All You Need</a></div>
  </section>

  <section v-else-if="props.mode === 'qkv'" class="cv-card" aria-label="Desenho causal separado de query key value">
    <svg class="qkv-diagram" viewBox="0 0 520 120" role="img" aria-label="Token atual consulta chaves e recebe valores anteriores"><rect x="18" y="42" width="126" height="38" rx="8" fill="#f3e4dc" stroke="#85243b"/><text x="81" y="66" text-anchor="middle">token atual</text><path d="M145 61h58" stroke="#85243b" stroke-width="3"/><rect x="205" y="20" width="90" height="28" rx="6" fill="#eef3f1" stroke="#56736a"/><text x="250" y="39" text-anchor="middle">Q</text><rect x="205" y="70" width="90" height="28" rx="6" fill="#eef3f1" stroke="#56736a"/><text x="250" y="89" text-anchor="middle">V</text><path d="M295 34h45M295 84h45" stroke="#56736a" stroke-width="3"/><rect x="350" y="42" width="150" height="38" rx="8" fill="#f6f5e9" stroke="#85243b"/><text x="425" y="66" text-anchor="middle">contexto permitido</text></svg>
    <div><small>UM DESENHO À PARTE · SEM DERIVAÇÃO</small><p>Q pergunta, K oferece pistas e V carrega conteúdo. A máscara causal impede olhar para tokens futuros durante a geração.</p></div>
  </section>

  <section v-else-if="props.mode === 'skill'" class="cv-card" aria-label="Skill reutilizável entre ferramenta e MCP">
    <div class="skill-flow"><span>objetivo</span><b>→</b><span class="skill-box">skill versionada<br><small>entradas · permissão · teste</small></span><b>→</b><span>tool</span><b>→</b><span>MCP</span></div>
    <div><small>REUTILIZAR SEM ESCONDER AS REGRAS</small><p>Uma skill é uma receita testável para uma tarefa: escolhe a ferramenta, registra limites e diz como conferir o resultado. MCP pode conectar essa capacidade; não substitui a especificação.</p></div>
  </section>

  <section v-else class="cv-card" aria-label="Escolha final observável">
    <div class="choice-grid">
      <button v-for="(item, i) in choices" :key="item[0]" type="button" :class="{selected: i === choice}" @click="choice = i">{{ item[0] }}</button>
    </div>
    <div class="choice-readout" aria-live="polite"><small>PRÓXIMO PASSO OBSERVÁVEL</small><h3>{{ choices[choice][0] }}</h3><p>{{ choices[choice][1] }} · tipo de saída: <b>{{ choices[choice][2] }}</b></p></div>
  </section>
</template>

<style scoped>
.cv-card{display:grid;grid-template-columns:minmax(140px,210px) 1fr;gap:18px;align-items:center;border:1px solid #cfd8d4;border-radius:10px;padding:15px;margin:12px 0;background:#fbfcfa;color:#24323b}
.cv-card small{letter-spacing:.06em;color:#66756f;font-weight:700}.cv-card h3{margin:.35em 0;color:#85243b}.cv-card p{margin:.35em 0;line-height:1.35}.cv-card a{color:#85243b;font-size:.78em}.cv-portrait{background:#f5edef;border-radius:8px;padding:8px}.cv-book{grid-template-columns:150px 1fr}.title-page{min-height:145px;display:grid;align-content:center;gap:8px;text-align:center;background:#f3e4dc;border:2px solid #85243b;color:#85243b;padding:10px}.title-page strong{font-size:1.2em;line-height:1.05}.title-page span{font-size:.72em}.sequence{position:relative;display:flex;gap:8px;flex-wrap:wrap;padding:12px;background:#eef3f1;border-radius:8px;min-height:90px;align-content:start}.sequence span{padding:5px 7px;background:white;border:1px solid #cfd8d4;border-radius:5px}.sequence .far{border-color:#85243b;color:#85243b;font-weight:700}.sequence svg{position:absolute;inset:42px 8px 0;width:calc(100% - 16px);height:52px}.history-diagram,.qkv-diagram{width:100%;height:auto}.skill-flow{grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center}.skill-flow span,.skill-box{border:1px solid #85243b;border-radius:7px;padding:8px 10px;background:#fff;text-align:center}.skill-box{background:#f5edef}.choice-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;grid-column:1/-1}.choice-grid button{padding:9px;border:1px solid #cfd8d4;background:#fff;border-radius:7px;cursor:pointer;font-weight:700;color:#24323b}.choice-grid button.selected{background:#85243b;color:#fff;border-color:#85243b}.choice-readout{grid-column:1/-1;background:#f6f5e9;padding:12px;border-radius:8px}.choice-readout h3{margin:.25em 0}@media(max-width:700px){.cv-card,.cv-book{grid-template-columns:1fr}.choice-grid{grid-template-columns:repeat(2,1fr)}}
</style>