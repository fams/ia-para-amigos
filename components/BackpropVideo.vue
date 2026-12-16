<script setup>
const videoBase = import.meta.env.VITE_AULA_OFFLINE === '1' ? import.meta.env.BASE_URL : 'https://fams.github.io/ia-para-amigos-preview/'
const url = videoBase + 'videos/backprop-manim'
</script>

<template>
  <figure class="backprop">
    <video :src="url + '.mp4'" :poster="url + '.jpg'" controls playsinline preload="metadata" aria-label="Vídeo: como a rede ajusta seus pesos" />
    <figcaption>Primeiro a rede faz uma previsão. Depois calcula gradientes. Só então o otimizador ajusta os pesos.</figcaption>
  </figure>
</template>

<style scoped>
.backprop { margin: 8px auto 0; max-width: 585px; }
video { display: block; width: 100%; max-height: 320px; aspect-ratio: 16 / 9; background: #f9f7f2; border: 1px solid #ded8cb; border-radius: 12px; }
figcaption { margin-top: 8px; color: #31465c; font-size: 14px; line-height: 1.35; }
</style>
