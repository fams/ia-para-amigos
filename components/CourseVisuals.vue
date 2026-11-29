<script setup>
import { ref } from 'vue'
const props = defineProps({ mode: { type: String, default: 'markov' } })
const assetBase = import.meta.env.BASE_URL + 'assets/'
const choice = ref(0)
const choices = [
  ['Completar a frase', 'A previsão pode ser feita sem fonte externa.', 'previsão'],
  ['Consultar PDF', 'Há uma fonte que precisa ser localizada e citada.', 'evidência'],
  ['Consultar agenda', 'Uma ferramenta de leitura pode confirmar o horário.', 'permissão'],
  ['Resolver conflito', 'Duas fontes discordam; a próxima ação é revisão humana.', 'revisão']
]
</script>

<template>
  <section v-if="props.mode === 'markov'" class="cv-card cv-markov" aria-label="Retrato histórico de Andrey Markov">
    <figure class="document-figure"><img  :src="assetBase + 'AAMarkov.jpg'" alt="Retrato de Andrey Markov" /><figcaption>Andrey Markov (1856–1922). Crédito: <a href="https://commons.wikimedia.org/wiki/File:AAMarkov.jpg" target="_blank" rel="noreferrer">Wikimedia Commons, AAMarkov.jpg</a>.</figcaption></figure>
    <div><small>RETRATO HISTÓRICO · ANDREY MARKOV (1856–1922)</small><h3>Dependência também pode produzir regularidade</h3><p>Uma disputa sobre independência, livre-arbítrio e sequências abre a ponte para linguagem.</p><a href="https://mathshistory.st-andrews.ac.uk/Biographies/Markov/" target="_blank" rel="noreferrer">Referência biográfica · MacTutor</a></div>
  </section>

  <section v-else-if="props.mode === 'machado'" class="cv-card cv-book" aria-label="Folha de rosto da primeira edição de Memórias Póstumas de Brás Cubas">
    <figure class="document-figure title-page"><img  :src="assetBase + 'machado-p7.png'" alt="Folha de rosto renderizada da primeira edição de Memórias Póstumas de Brás Cubas" /><figcaption>Primeira edição, página 7. <a href="https://digital.bbm.usp.br/bitstream/bbm/4826/1/002078_COMPLETO.pdf" target="_blank" rel="noreferrer">PDF digital da BBM-USP</a>.</figcaption></figure>
    <div><small>FOLHA DE ROSTO · ANTES DA DEMONSTRAÇÃO</small><p>O texto literário vira uma sequência observável: letras, pares e transições.</p><p><small>Imagem renderizada da fonte documental, sem recompor o texto.</small></p></div>
  </section>

  <section v-else-if="props.mode === 'attention'" class="cv-card cv-attention" aria-label="Comparação visual entre RNN e atenção">
    <div class="sequence" role="img" aria-label="A mesma pista distante ligada à palavra previsão"><span>Quando</span><span>o</span><span>aviso</span><span class="far">das 19h</span><span>chega,</span><span>aula</span><svg viewBox="0 0 480 54"><path d="M50 42 C170 0 330 0 430 42" fill="none" stroke="#85243b" stroke-width="3" stroke-dasharray="7 5"/><text x="174" y="18" fill="#85243b">pista distante</text></svg></div>
    <div><small>MESMA PISTA · DOIS JEITOS DE RELACIONAR CONTEXTO</small><h3>RNN carrega; atenção relaciona</h3><p>A RNN passa um estado ao longo da sequência. A atenção pode ligar “das 19h” diretamente a “aula”, mesmo estando distante.</p></div>
  </section>

  <section v-else-if="props.mode === 'transformer-history'" class="cv-card cv-transformer" aria-label="Figura 1 original do artigo Attention Is All You Need">
    <figure class="document-figure transformer-figure"><img  :src="assetBase + 'attention-figure-1.png'" alt="Figura 1 do artigo Attention Is All You Need, mostrando a arquitetura do Transformer" /><figcaption>Figura 1, <i>Attention Is All You Need</i> (2017). <a href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noreferrer">Vaswani et al.</a>.</figcaption></figure>
    <div><small>FIGURA 1 · OBJETO HISTÓRICO</small><p>O desenho situa o artigo e mostra o encoder–decoder original. Nesta aula, o foco é a ideia de relacionar partes do contexto, não reconstruir toda a arquitetura.</p></div>
  </section>

  <section v-else-if="props.mode === 'qkv'" class="cv-card cv-qkv" aria-label="Desenho causal separado de query key value">
    <svg class="qkv-diagram" viewBox="0 0 680 230" role="img" aria-label="Query e key entram separadamente na pontuação; value segue separado até a mistura; posições futuras são bloqueadas"><defs><marker id="qkv-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0l8 4-8 4z" fill="#85243b"/></marker></defs><rect x="18" y="32" width="132" height="42" rx="8" fill="#f3e4dc" stroke="#85243b"/><text x="84" y="58" text-anchor="middle">token atual</text><rect x="18" y="146" width="132" height="42" rx="8" fill="#eef3f1" stroke="#56736a"/><text x="84" y="172" text-anchor="middle">posição permitida</text><path d="M150 53h52v24h42" fill="none" stroke="#85243b" stroke-width="3" marker-end="url(#qkv-arrow)"/><path d="M150 167h52v-24h42" fill="none" stroke="#56736a" stroke-width="3" marker-end="url(#qkv-arrow)"/><path d="M150 167h52v45h42" fill="none" stroke="#56736a" stroke-width="3" marker-end="url(#qkv-arrow)"/><rect x="244" y="60" width="112" height="34" rx="6" fill="#eef3f1" stroke="#56736a"/><text x="300" y="82" text-anchor="middle">Q · pergunta</text><rect x="244" y="126" width="112" height="34" rx="6" fill="#eef3f1" stroke="#56736a"/><text x="300" y="148" text-anchor="middle">K · pista</text><rect x="244" y="190" width="112" height="34" rx="6" fill="#eef3f1" stroke="#56736a"/><text x="300" y="212" text-anchor="middle">V · conteúdo</text><path d="M356 77h46v34h40" fill="none" stroke="#85243b" stroke-width="3" marker-end="url(#qkv-arrow)"/><path d="M356 143h46v-32h40" fill="none" stroke="#85243b" stroke-width="3" marker-end="url(#qkv-arrow)"/><rect x="442" y="82" width="132" height="58" rx="8" fill="#f6f5e9" stroke="#85243b"/><text x="508" y="106" text-anchor="middle">pontuar Q·K</text><text x="508" y="126" text-anchor="middle">+ máscara causal</text><path d="M574 111h40" stroke="#85243b" stroke-width="3" marker-end="url(#qkv-arrow)"/><path d="M356 207h258v-80" fill="none" stroke="#56736a" stroke-width="3" marker-end="url(#qkv-arrow)"/><rect x="614" y="82" width="58" height="58" rx="8" fill="#f5edef" stroke="#85243b"/><text x="643" y="106" text-anchor="middle">mistura</text><text x="643" y="126" text-anchor="middle">V</text></svg>
    <div><small>UM DESENHO À PARTE · SEM DERIVAÇÃO</small><p>Q pergunta e K oferece pistas para a pontuação. V segue um caminho separado e só entra na mistura com os pesos resultantes. A máscara bloqueia posições futuras.</p></div>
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
.cv-card small{letter-spacing:.06em;color:#66756f;font-weight:700}.cv-card h3{margin:.35em 0;color:#85243b}.cv-card p{margin:.35em 0;line-height:1.35}.cv-card a{color:#85243b;font-size:.78em}.document-figure{margin:0;background:#f5edef;border-radius:8px;padding:8px}.document-figure img{display:block;width:100%;max-height:190px;object-fit:contain;border-radius:5px}.document-figure figcaption{font-size:.68em;line-height:1.25;margin-top:6px}.document-figure a{font-size:1em}.cv-book{grid-template-columns:190px 1fr}.title-page{min-height:145px}.transformer-figure{grid-column:1/-1;display:grid;grid-template-columns:minmax(280px,1fr) 1fr;gap:14px;align-items:center}.transformer-figure img{max-height:210px}.qkv-diagram{width:100%;height:auto}.title-page{min-height:145px;display:grid;align-content:center;gap:8px;text-align:center;background:#f3e4dc;border:2px solid #85243b;color:#85243b;padding:10px}.title-page strong{font-size:1.2em;line-height:1.05}.title-page span{font-size:.72em}.sequence{position:relative;display:flex;gap:8px;flex-wrap:wrap;padding:12px;background:#eef3f1;border-radius:8px;min-height:90px;align-content:start}.sequence span{padding:5px 7px;background:white;border:1px solid #cfd8d4;border-radius:5px}.sequence .far{border-color:#85243b;color:#85243b;font-weight:700}.sequence svg{position:absolute;inset:42px 8px 0;width:calc(100% - 16px);height:52px}.history-diagram,.qkv-diagram{width:100%;height:auto}.skill-flow{grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center}.skill-flow span,.skill-box{border:1px solid #85243b;border-radius:7px;padding:8px 10px;background:#fff;text-align:center}.skill-box{background:#f5edef}.choice-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;grid-column:1/-1}.choice-grid button{padding:9px;border:1px solid #cfd8d4;background:#fff;border-radius:7px;cursor:pointer;font-weight:700;color:#24323b}.choice-grid button.selected{background:#85243b;color:#fff;border-color:#85243b}.choice-readout{grid-column:1/-1;background:#f6f5e9;padding:12px;border-radius:8px}.choice-readout h3{margin:.25em 0}
/* Slidev scales a 980px canvas. Viewport breakpoints must not stack its cards. */
.cv-markov,.cv-book,.cv-attention,.cv-transformer,.cv-qkv{padding:9px 12px;margin:8px 0;gap:14px;grid-template-columns:188px minmax(0,1fr)}
.cv-markov .document-figure,.cv-book .document-figure{padding:5px}
.cv-markov img{height:105px}
.cv-book .title-page{min-height:0;gap:0}
.cv-book img{height:82px}
.cv-markov figcaption,.cv-book figcaption{margin-top:4px}
.cv-attention{grid-template-columns: minmax(0,1.05fr) minmax(0,1fr)}
.cv-attention .sequence{min-height:90px}
.cv-transformer{grid-template-columns: minmax(0,380px) minmax(0,1fr)}
.cv-transformer .transformer-figure{grid-column:auto;display:block;text-align:center}
.cv-transformer img{height:172px}
.cv-qkv{grid-template-columns: minmax(0,520px) minmax(0,1fr)}
.cv-qkv .qkv-diagram{max-height:170px}
</style>