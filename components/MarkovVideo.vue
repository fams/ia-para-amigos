<script setup>
import { ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client/logic/slides.ts'

const active = useIsSlideActive()
const video = ref(null)
const videoBase = import.meta.env.VITE_AULA_OFFLINE === '1' ? import.meta.env.BASE_URL : 'https://fams.github.io/ia-para-amigos-preview/'
const approvedVideo = videoBase + 'videos/markov-quatro-livros-revisado.mp4?v=4422dff'
const approvedPoster = videoBase + 'videos/bras-markov-poster.jpg'
watch(active, (isActive) => { if (!isActive) video.value?.pause() })
</script>

<template>
  <figure class="markov-film">
    <video ref="video" controls playsinline preload="none"
      :poster="approvedPoster"
      :src="approvedVideo"
      aria-label="Animação: quatro livros, a distribuição da próxima letra e uma sequência formada letra por letra"
      @keydown.stop>
      Seu navegador não conseguiu reproduzir o vídeo.
    </video>
    <figcaption>
      <span><i>Memórias Póstumas de Brás Cubas</i> · livro integral, <a href="https://digital.bbm.usp.br/handle/bbm/4826?locale=pt_BR" target="_blank" rel="noopener noreferrer">edição de 1881</a>. Q → U: 3.392/3.392 nesta edição. Compare a linha A nos quatro livros.</span>
      <a :href="approvedVideo" target="_blank" rel="noopener noreferrer">Abrir vídeo</a>
    </figcaption>
  </figure>
</template>

<style scoped>
.markov-film { margin: 0 auto; width: 540px; max-width: 100%; }
video { display:block; width:100%; aspect-ratio:16/9; object-fit:contain; background:var(--paper,#fcfdfb); border:1px solid var(--line,#688b88); border-radius:9px; }
video {width:368px;margin:auto}video:fullscreen{width:100%;height:100%}figcaption { display:flex; justify-content:space-between; gap:16px; color:var(--muted); font-size:15px; margin-top:8px; line-height:1.24; }
figcaption a { color:var(--accent); text-decoration:underline; white-space:nowrap; }
</style>
