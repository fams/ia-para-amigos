<script setup>
defineProps({tema:String, titulo:String})
</script>
<template>
<section class="aula" @click.stop>
  <header><div class="rubrica">{{tema}}</div><h1>{{titulo}}</h1></header>
  <div class="miolo"><slot/></div>
  <footer v-if="$slots.rodape"><slot name="rodape"/></footer>
</section>
</template>
<style>
.slidev-layout .aula {position:absolute;inset:0;box-sizing:border-box;background:#fffdf8;color:#142f40;padding:32px 46px 34px;display:flex;flex-direction:column;font:21px/1.35 Arial,sans-serif;--t:#006d67;--vinho:#8c3242}
.aula .rubrica,.aula .legenda{font-weight:700;letter-spacing:1.5px;font-size:15px;color:var(--t);text-transform:uppercase}
.aula header h1{font:700 37px/1.12 Arial;letter-spacing:-1.1px;max-width:none;margin:9px 0 0;color:inherit}
.aula .miolo{display:flex;flex-direction:column;justify-content:center;min-height:0;flex:1;gap:19px}
.aula .duas{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:36px}
.aula .lista{display:grid;gap:14px}
.aula p,.aula h2,.aula figure{margin:0;color:inherit;font-size:inherit;line-height:1.36}
.aula h2{font-weight:bold;font-size:26px}
.aula .voz{font-size:32px;line-height:1.3;letter-spacing:-.5px}
.aula .maior{font-size:43px;line-height:1.18;letter-spacing:-1px}
.aula .leitura{font-size:24px}
.aula strong,.aula b,.aula a{color:var(--t)}
.aula .err{color:var(--vinho)}
.aula .menor,.aula small{font-size:17px;color:#435d68}
.aula .foco{padding:15px 20px;background:#e6f3ee}
.aula footer{font-size:19px;font-weight:600;line-height:1.3;color:#285663}
.aula a{text-decoration:underline;text-underline-offset:3px}
.aula .acoes,.aula .linha{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.aula button,.aula select,.aula input{font:600 17px/1.18 Arial,sans-serif;min-height:43px;border:1px solid #528780;border-radius:5px;background:#fff;color:var(--t);padding:9px 14px;cursor:pointer;touch-action:manipulation}
.aula button[aria-pressed=true],.aula .acao{background:var(--t);color:white}
.aula button:hover{box-shadow:0 0 0 2px #74b4aa}
.aula button:disabled{opacity:.55;cursor:default}
.aula .registro{display:grid;grid-template-columns:200px 1fr;gap:24px;align-items:baseline;padding:12px 0;border-bottom:1px solid #c8d8d5}
.aula .registro:last-child{border-bottom:none}
.aula .rota{display:flex;gap:12px;align-items:center;justify-content:space-between}
.aula .rota span{flex:1;font-size:20px;text-align:center;padding:14px 5px;background:#edf1f0}
.aula .rota span.ativo{background:var(--t);color:white}
.aula .rota i{font-size:29px;font-style:normal}
.aula .linha img{object-fit:contain}
.aula .legenda,.aula .menor{line-height:1.35}
.aula .prob{display:flex;height:53px;color:white;font-size:18px;font-weight:bold;text-align:center;line-height:53px}
.aula .prob span{background:#006d67;white-space:nowrap}
.aula .prob span:nth-child(2){background:#355b80}
.aula .prob span:nth-child(3){background:#8c3242}
.aula .prob span:nth-child(4){background:#745527}
.slidev-layout .aula svg text{font-family:Arial,sans-serif;font-size:17px!important;letter-spacing:normal}
.slidev-layout .aula .miolo {gap:15px}
.slidev-layout .aula .miolo>.duas>svg{max-width:100%}
</style>
