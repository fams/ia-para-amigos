import test from 'node:test'
import assert from 'node:assert/strict'
import { publicSource, selectRequests } from '../scripts/publicar-previas.mjs'
const a = 'a'.repeat(40), b = 'b'.repeat(40), c = 'c'.repeat(40)
const sample=(id,head_branch,head_sha,more={})=>({
  id,head_branch,head_sha,display_title:'Solicitação #publish',event:'push',conclusion:'success',...more,
})
test('inclui só pedidos explícitos da mesma branch e preserva o último publicado',()=>{
  const runs=[
    sample(1,'dev',a),sample(2,'teste/layout',b),
    sample(3,'dev',c,{display_title:'Push sem publicação'}),
    sample(4,'dev',c,{conclusion:'failure'}),
    sample(5,'dev',c),sample(6,'main',c),sample(7,'apagada',c),
    sample(8,'pilotos',a),sample(9,'dev',b),
  ]
  const refs=new Map([['dev',c],['teste/layout',b],['main',c],['pilotos',a]])
  const ancestor=(requested,head)=>requested===head||(requested===a&&head===c)
  const message=sha=>sha===c?'Push regular':sha===b?'Ajusta layout\n\n#publish':'Publica aula #publish'
  assert.deepEqual(selectRequests(runs,refs,ancestor,message),[['dev',a],['teste/layout',b]])
})
test('só aceita #publish como palavra inteira',()=>{
  const refs=new Map([['dev',a]])
  for(const text of ['#publisher','fix#publish','NÃO #publish-private',' #PUBLISH ']){
    assert.deepEqual(selectRequests([sample(1,'dev',a)],refs,()=>true,()=>text),[])
  }
})
test('preserva a legenda ao retirar links privados',()=>{
  const doc='[Aula dos Amigos](https://chatgpt.com/api/library/files/libfile-1/download)\n<a href="https://drive.google.com/file/d/abc/view">https://drive.google.com/file/d/abc/view</a>\n[DORA](https://dora.dev/ai/)'
  assert.equal(publicSource(doc),'Aula dos Amigos\nReferência de acesso restrito\n[DORA](https://dora.dev/ai/)')
})
