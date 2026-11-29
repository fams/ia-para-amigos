<script setup>
const columns = [
  { x:135, ys:[87,118,149,200] },
  { x:430, ys:[87,118,149,200] },
  { x:725, ys:[87,118,149,200] },
]
const edges = columns.slice(0,-1).flatMap((source,i) => source.ys.flatMap(y1 =>
  columns[i+1].ys.map(y2 => ({x1:source.x+9,y1,x2:columns[i+1].x-9,y2}))
))
</script>

<template>
  <section class="hidden-intro">
    <p class="intro">A entrada recebe os pixels. A camada oculta calcula sinais intermediários. A saída transforma esses sinais em escores para os dígitos.</p>
    <svg class="network" viewBox="0 0 860 229" role="img" aria-label="Três camadas: camada de entrada com 784 pixels em uma imagem de 28 por 28; camada oculta, ou hidden, com 32 neurônios ReLU; camada de saída com 10 escores para os dígitos de zero a nove. As reticências indicam nós omitidos.">
      <rect x="18" y="4" width="234" height="218" rx="17" fill="#e9f1f8" stroke="#95b1c4" />
      <rect x="313" y="4" width="234" height="218" rx="17" fill="#e1f1ea" stroke="#79ae9c" stroke-width="1.5" />
      <rect x="608" y="4" width="234" height="218" rx="17" fill="#f6eee5" stroke="#bfab94" />
      <g class="connections">
        <line v-for="edge in edges" :key="[edge.x1,edge.y1,edge.y2].join('-')" :x1="edge.x1" :y1="edge.y1" :x2="edge.x2" :y2="edge.y2" />
      </g>
      <g text-anchor="middle">
        <text class="stage" x="135" y="26">CAMADA DE ENTRADA</text><text class="stage focus" x="430" y="26">CAMADA OCULTA (HIDDEN)</text><text class="stage" x="725" y="26">CAMADA DE SAÍDA</text>
        <text class="label" x="135" y="48">784 pixels · 28 × 28</text><text class="label focus" x="430" y="48">32 neurônios ReLU</text><text class="label" x="725" y="48">10 escores · dígitos 0 a 9</text>
        <text class="role" x="135" y="68">Recebe a imagem</text><text class="role focus" x="430" y="68">Calcula sinais intermediários</text><text class="role" x="725" y="68">Dá um escore por dígito</text>
        <g v-for="(column,i) in columns" :key="column.x" :class="['nodes', {hiddenNodes:i===1}]">
          <circle v-for="y in column.ys" :key="y" :cx="column.x" :cy="y" r="8" />
          <text class="ellipsis" :x="column.x" y="181">⋮</text>
        </g>
        <g class="digits" text-anchor="start">
          <text x="746" y="92">0</text><text x="746" y="123">1</text><text x="746" y="154">2</text><text x="746" y="205">9</text>
        </g>
      </g>
    </svg>
    <div class="explain"><b>Por que “oculta”?</b> Seus sinais não vêm na imagem nem são a resposta. Cada neurônio combina os pixels com pesos aprendidos para produzir um desses sinais.</div>
  </section>
</template>

<style scoped>
.hidden-intro{color:#17324d}.hidden-intro .intro{font-size:19px;line-height:1.36;margin:0 0 12px;max-width:825px}.network{display:block;width:100%;height:auto;overflow:visible}.connections{stroke:#729d9a;stroke-width:.8;opacity:.48}.stage{font:700 12px Arial;letter-spacing:1.6px;fill:#496373}.label{font:700 18px Arial;fill:#17324d}.role{font:400 14px Arial;fill:#405c6b}.focus{fill:#146355}.nodes circle{fill:#fbfdfc;stroke:#4b8d84;stroke-width:2}.hiddenNodes circle{fill:#24917a;stroke:#146355}.ellipsis{font:700 22px Arial;fill:#365a60}.digits{font:700 14px Arial;fill:#496373}.explain{border-left:4px solid #27836f;border-radius:0 8px 8px 0;background:#edf6f1;padding:11px 15px;margin-top:10px;font-size:18px;line-height:1.36}.explain b{color:#126758;margin-right:5px}
</style>
