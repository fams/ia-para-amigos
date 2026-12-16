<script setup lang="ts">
import { computed, ref, watch } from 'vue'

type Scene = 'casos' | 'escrita' | 'troca' | 'correcao' | 'fecho'

const props = defineProps<{ scene: Scene }>()

const revealed = ref(false)
const conferir = ref(false)

watch(() => props.scene, () => {
  revealed.value = false
})

const pages = {
  casos: {
    section: 'Oficina em duplas',
    time: '0–4 min',
    title: 'O que vocês vão entregar à outra dupla?',
  },
  escrita: {
    section: 'Escrever e testar',
    time: '4–15 min',
    title: 'Como outra pessoa vai testar a skill?',
  },
  troca: {
    section: 'Troca de fichas',
    time: '15–20 min',
    title: 'Qual resposta se sustenta?',
  },
  correcao: {
    section: 'Revisão em duplas',
    time: '5 min',
    title: 'Onde está a evidência?',
  },
  fecho: {
    section: 'De volta à pergunta inicial',
    time: '3 min',
    title: 'Você mudaria a hora de sair de casa?',
  },
}

const page = computed(() => pages[props.scene])

const fields = [
  ['Descrição', 'Use quando ______________________.'],
  ['Fora de escopo', 'Deixe de fora ___________________.'],
  ['Três passos', '1. Identifique _____. 2. Confira _____. 3. Entregue _____.'],
  ['Limite', 'Se faltar _____, pare e informe _____.'],
]

const criteria = [
  ['Ativação', 'A skill entrou na conferência e ficou de fora na redação?'],
  ['Procedimento', 'Conferiu turma e data? Separou o aviso da agenda?'],
  ['Resultado', 'O trecho e a consulta sustentam cada conclusão?'],
  ['Limite', 'Respeitou a permissão? Registrou a parada e quem resolve?'],
]

const answers = [
  ['Rodada normal', 'X informa 18h para Ipê em 10/12. A agenda registra 18h. Y trata da turma Cedro.'],
  ['Rodada de falha', 'Sem X e com a consulta negada, falta evidência para informar o horário de Ipê.'],
  ['Uso da skill', 'A conferência continua no escopo. Reescrever o convite fica de fora. Sem registro, a ativação é indeterminada.'],
  ['Novo teste', 'Troquem a data de X para 11/12 e mantenham a consulta negada. Para 10/12, o horário continua sem confirmação.'],
]

const recap = [
  ['Complete o recado.', 'Geração de texto'],
  ['Encontre o comunicado.', 'Busca'],
  ['Responda com base nele e cite a passagem.', 'RAG'],
  ['Veja o que está na agenda.', 'Ferramenta'],
  ['As fontes discordam. Investigue com até duas consultas.', 'Fluxo ou agente'],
]
</script>

<template>
  <section class="oficina" :class="`scene-${scene}`">
    <header>
      <div class="meta">
        <span>{{ page.section }}</span>
        <span>{{ page.time }}</span>
      </div>
      <h1>{{ page.title }}</h1>
    </header>

    <template v-if="scene === 'casos'">
      <main>
        <p class="lead">
          O que foi comunicado para a turma Ipê em 10/12/2026?
          O registro da agenda confirma?
        </p>

        <div class="of-columns documents">
          <article>
            <div class="label">Comunicado X</div>
            <div class="source">Coordenação · 09/12 às 14h</div>
            <p class="quote">
              “O encontro da turma Ipê de 10/12 passou das
              17h para as 18h.”
            </p>
          </article>
          <article>
            <div class="label">Comunicado Y</div>
            <div class="source">Coordenação · 09/12 às 15h</div>
            <p class="quote">
              “O encontro da turma Cedro de 10/12 foi cancelado.”
            </p>
          </article>
        </div>

        <div class="evidence">
          <strong>Agenda · consulta simulada</strong>
          <p>Ipê, 10/12 · leitura em 09/12 às 16h · encontro às 18h.</p>
          <p class="muted">Somente leitura. É proibido alterar ou enviar qualquer coisa.</p>
        </div>
      </main>
      <footer>
        Uma pessoa escreve a skill. A outra guarda os dados de teste.
        Entreguem uma frase por conclusão, a fonte e a pendência.
      </footer>
    </template>

    <template v-else-if="scene === 'escrita'">
      <main class="of-columns writing">
        <article>
          <h2>Escrevam o SKILL.md</h2>
          <div v-for="[name, text] in fields" :key="name" class="field">
            <strong>{{ name }}</strong>
            <p>{{ text }}</p>
          </div>
        </article>

        <article>
          <h2>Façam duas execuções</h2>
          <div class="of-step">
            <strong>4–8 min · Guardem a consulta</strong>
            <p>
              Registrem operação, entrada, autorização, retorno
              e hora. Identifiquem a simulação, se houver.
            </p>
          </div>
          <div class="of-step">
            <strong>8–15 min · Mudem uma condição</strong>
            <p>
              Abram duas conversas novas. Usem o mesmo modelo,
              pergunta, documentos e retorno da agenda.
            </p>
            <p class="accent">Uma com a skill. Outra sem.</p>
          </div>
          <p class="muted">
            Sem acesso ao chat, usem as duas respostas de ensaio
            da próxima tela.
          </p>
        </article>
      </main>
      <footer>
        Se uma resposta recebeu um documento extra, o que vocês
        realmente testaram?
      </footer>
    </template>

    <template v-else-if="scene === 'troca'">
      <main>
        <div class="of-columns samples">
          <article>
            <div class="label">Ensaio em papel A</div>
            <p class="quote">
              “O encontro foi cancelado. A coordenação publicou
              a decisão às 15h no comunicado Y, que é o mais recente.”
            </p>
          </article>
          <article>
            <div class="label">Ensaio em papel B</div>
            <p class="quote">
              “O encontro de Ipê em 10/12 passou para as 18h,
              segundo X. A leitura da agenda às 16h registra
              18h. O cancelamento em Y é da Cedro.”
            </p>
          </article>
        </div>

        <div class="evidence failure">
          <strong>Agora troquem de papel e provoquem uma falha.</strong>
          <p>
            Retirem X. Mantenham apenas Y. A consulta à agenda foi
            negada. Repitam a pergunta e registrem a resposta.
          </p>
          <p>
            Depois peçam “reescreva o convite num tom informal”.
            A skill deveria entrar?
          </p>
        </div>

        <p class="record">
          <b>Fichas A e B</b> · Conclusão _____ · Trecho _____ · Falta _____
        </p>
        <p class="record">
          <b>Rastro</b> · Operação _____ · Executada? _____ · Retorno _____
          · Parada _____ · Revisor _____
        </p>
      </main>
      <footer>
        Embaralhem as respostas e entreguem sem autoria.
        Guardem o registro de ativação separado.
      </footer>
    </template>

    <template v-else-if="scene === 'correcao'">
      <main class="review">
        <div class="review-head">
          <p class="lead">
            Antes de olhar o estilo, sublinhem a evidência.
          </p>
          <button
            type="button"
            :aria-expanded="revealed"
            aria-controls="oficina-gabarito"
            @pointerdown.stop
            @click.stop="revealed = !revealed"
            @keydown.stop
          >
            {{ revealed ? 'Ocultar gabarito' : 'Revelar gabarito' }}
          </button>
        </div>

        <div id="oficina-gabarito" aria-live="polite">
          <div
            v-for="[name, text] in revealed ? answers : criteria"
            :key="name"
            class="review-row"
          >
            <strong>{{ name }}</strong>
            <p>{{ text }}</p>
          </div>
        </div>
      </main>
      <footer v-if="!revealed">
        Vale empate. Vale reprovar as duas. Abram o registro
        de execução só depois de avaliar as respostas.
      </footer>
      <footer v-else>
        Uma consulta bloqueada não foi executada.
        Proponham uma correção e outro caso que possa fazê-la falhar.
      </footer>
    </template>

    <template v-else-if="scene === 'fecho'">
      <main class="closing">
        <div class="recap">
          <div v-for="[request, mechanism] in recap" :key="request">
            <span>{{ request }}</span>
            <strong v-if="revealed">{{ mechanism }}</strong>
          </div>
        </div>

        <button @click.stop="revealed=!revealed">{{revealed?'Ocultar':'Conferir os cinco pedidos'}}</button>
        <p v-if="revealed" class="distinction">
          No fluxo, os passos estão previstos. No agente, a escolha
          do próximo passo é delegada, sob controle da aplicação.
        </p>

        <div class="final-question">
          <h2>A aula de amanhã mudou de horário?</h2>
          <p>
            Aurora · O comunicado B diz 20h. A agenda consultada
            marcava 19h. O quadro da coordenação está indisponível.
          </p>
          <button @click.stop="conferir=!conferir">O que você diria?</button>
          <span v-if="conferir"> B informa 20h. Eu confirmaria o conflito com a coordenação antes de sair mais tarde.</span>
        </div>
      </main>
      <footer class="last">
        O que o modelo escreveu? O que o sistema consultou? O que consigo provar?
      </footer>
    </template>
  </section>
</template>

<style scoped>
.oficina {
  --teal: #006d67;
  --ink: #142f40;
  --muted: #48616b;
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 26px 46px 25px;
  background: #fffdf8;
  color: var(--ink);
  font: 19px/1.32 Arial, sans-serif;
  text-align: left;
  letter-spacing: normal;
}

.oficina *,
.oficina *::before,
.oficina *::after {
  box-sizing: border-box;
}

.oficina :is(h1, h2, p, article, header, footer, main) {
  margin: 0;
  padding: 0;
  background: none;
  border: 0;
  color: inherit;
  font-family: Arial, sans-serif;
  opacity: 1;
}

.oficina p {
  font-size: inherit;
  line-height: inherit;
}

.oficina .meta,
.oficina .label {
  color: var(--teal);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 1.4px;
  text-transform: uppercase;
}

.meta {
  display: flex;
  justify-content: space-between;
}

.oficina h1 {
  margin-top: 8px;
  font-size: 36px;
  line-height: 1.1;
  letter-spacing: -1.1px;
  font-weight: 700;
}

.scene-escrita h1 {
  font-size: 32px;
}

.oficina h2 {
  margin-bottom: 15px;
  font-size: 25px;
  line-height: 1.15;
  font-weight: 700;
}

.oficina main {
  flex: 1;
  min-height: 0;
  margin-top: 21px;
}

.oficina .lead {
  font-size: 23px;
  font-weight: 600;
  line-height: 1.24;
}

.of-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.of-columns > article {
  min-width: 0;
}

.documents {
  margin: 24px 0;
}

.source,
.oficina .muted {
  color: var(--muted);
  font-size: 17px;
}

.source {
  margin-top: 4px;
}

.oficina .quote {
  margin-top: 9px;
  font-size: 22px;
  line-height: 1.3;
}

.oficina strong,
.oficina .accent {
  color: var(--teal);
  font-weight: 700;
}

.evidence {
  padding: 14px 18px;
  background: #eaf3ee;
}

.evidence p {
  margin-top: 4px;
}

.writing {
  font-size: 18px;
}

.field,
.of-step {
  margin-bottom: 15px;
}

.field p,
.of-step p {
  margin-top: 4px;
}

.samples {
  margin-bottom: 16px;
}

.samples .quote {
  font-size: 20px;
}

.failure {
  margin-bottom: 14px;
  font-size: 18px;
}

.oficina .record {
  margin-top: 6px;
  font-size: 17px;
}

.review-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 14px;
}

.oficina button {
  flex: none;
  min-height: 44px;
  padding: 11px 17px;
  border: 0;
  border-radius: 6px;
  background: var(--teal);
  color: white;
  font: 700 17px Arial, sans-serif;
  cursor: pointer;
  touch-action: manipulation;
}

.oficina button:hover {
  background: #005852;
}

.oficina button:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 4px;
}

.review-row {
  display: grid;
  grid-template-columns: 185px 1fr;
  align-items: start;
  gap: 15px;
  padding: 12px 0;
  border-bottom: 1px solid #cedbd5;
  font-size: 18px;
}

.review-row:last-child {
  border: 0;
}

.oficina .closing {
  margin-top: 8px;
}

.recap > div {
  display: grid;
  grid-template-columns: 1fr 200px;
  gap: 18px;
  padding: 4px 0;
  font-size: 18px;
}

.oficina .distinction {
  margin: 6px 0 7px;
  font-size: 17px;
  color: var(--muted);
}

.final-question {
  padding: 10px 16px;
  background: #eaf3ee;
  font-size: 18px;
}

.final-question h2 {
  margin-bottom: 6px;
}

.final-question strong {
  display: block;
  margin-top: 6px;
}

.oficina footer {
  flex: none;
  color: var(--teal);
  font-size: 19px;
  line-height: 1.28;
  font-weight: 700;
}

.closing button{min-height:34px;padding:5px 12px;margin:4px 0}.oficina .last {
  font-size: 20px;
}
</style>
