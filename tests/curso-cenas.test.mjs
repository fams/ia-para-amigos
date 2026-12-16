import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { scenes } from '../components/curso-cenas.mjs'
import { catalogLookup, demoPatient, endings, scenario } from '../components/curso-cenario.mjs'
import { runAuroraAgent } from '../components/aurora-agent.mjs'

test('63 telas e dois desvios opcionais, fonte sintética coerente e resposta verificável',()=>{

  const source=readFileSync(new URL('../slides.md',import.meta.url),'utf8');
  const fixture=readFileSync(new URL('../public/data/aviso-aula.md',import.meta.url),'utf8');
  assert.equal(new Date(scenario.occurrence+'T12:00:00Z').getUTCDay(),2);
  assert.equal(source.split(/^---$/m).length-2,67)
  assert.equal(source.match(/^hide: true$/gm).length,2)
  for (const key of ['A','B','C','D','E','F','G1','G2','H','I1','I2','J','K','L','M','N','O1','O2','P1','P2','Q1','Q2']) {
    assert.ok(source.includes('**'+key+' · '), key)
  }
  assert.equal(source.split('<CursoCena id="MCP-03" />').length,2)
  assert.ok(scenes['MCP-03'].steps.length>=3)
  assert.match(runAuroraAgent('aligned').reply,/agenda.*aviso B/i)
  for(const v of [scenario.group,scenario.C.group,scenario.B.at,'08/12/2026','19h','20h'])assert.ok(fixture.includes(v));
  assert.deepEqual(catalogLookup({group:'sombra em praças',date:scenario.occurrence}),{state:'empty',records:[]});
  assert.equal(catalogLookup({group:scenario.group,date:scenario.occurrence}).records[0].id,'A');
  assert.equal(demoPatient({id:'DEMO-99',scope:'patient:read'}).status,404);
  assert.equal(demoPatient({id:'DEMO-01',scope:'none'}).status,403);
  assert.equal(new Set(Object.values(endings).map(v=>v[1])).size,3);
});

test('a política do agente usa o retorno e respeita as consultas permitidas',()=>{
  assert.equal(runAuroraAgent('confirmed').reply,endings.B[1]);
  assert.equal(runAuroraAgent('cancelled').reply,endings.C2[1]);
  assert.equal(runAuroraAgent('unavailable').reply,endings.D[1]);
  assert.equal(runAuroraAgent('aligned').calls,1);
  for(const key of ['denied','limit']){
    const result=runAuroraAgent(key);
    assert.equal(result.calls,1);
    assert.equal(result.reply,endings.D[1]);
    assert.match(result.history.at(-1).observation,/ficou sem consulta/);
  }
});

test('oficina real local: inicializa, descobre, consulta e separa 200/404/403/503',async ()=>{
  const cwd=new URL('../public/oficina-mcp/',import.meta.url)
  const api=spawn(process.execPath,['rest-demo.mjs'],{cwd,env:{...process.env,OFICINA_PORT:'0'},stdio:['ignore','pipe','inherit']});
  try{
    const [ready]=await once(api.stdout,'data');
    const port=/:(\d+)\s*$/.exec(String(ready))[1];
    async function run(scope,which=port){
      const z=spawn(process.execPath,['mcp-demo.mjs'],{cwd,env:{...process.env,OFICINA_PORT:which,OFICINA_SCOPE:scope},stdio:['pipe','pipe','inherit']});
      const lines=[];
      z.stdout.on('data',d=>lines.push(String(d)));
      const msg=(method,id,params)=>({jsonrpc:'2.0',id,method,params});
      z.stdin.end([msg('initialize',1,{protocolVersion:'2025-06-18'}),msg('notifications/initialized'),msg('tools/list',2,{}),msg('tools/call',3,{name:'consultar_retorno',arguments:{id:'DEMO-01'}}),msg('tools/call',4,{name:'consultar_retorno',arguments:{id:'DEMO-99'}})].map(x=>JSON.stringify(x)).join('\n')+'\n');
      const [code]=await once(z,'close');assert.equal(code,0);
      return lines.join('').trim().split('\n').map(x=>JSON.parse(x));
    }
    const ok=await run('patient:read');
    assert.deepEqual(ok.map(x=>x.id),[1,2,3,4]);
    assert.equal(ok[1].result.tools[0].name,'consultar_retorno');
    const v=JSON.parse(ok[2].result.content[0].text);
    assert.equal(v.status,200);assert.equal(v.field,'data_retorno');
    assert.equal(JSON.parse(ok[3].result.content[0].text).status,404);
    const denied=await run('none');
    assert.equal(JSON.parse(denied[2].result.content[0].text).status,403);
    const request=await fetch('http://127.0.0.1:'+port+'/pacientes/DEMO-01/retorno',{method:'POST'});
    assert.equal(request.status,405);
    api.kill();await once(api,'close');
    const unavailable=await run('patient:read',port);
    assert.equal(JSON.parse(unavailable[2].result.content[0].text).status,503);
  } finally { if(!api.killed)api.kill() }
})
