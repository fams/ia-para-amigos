const { chromium } = require('playwright'), fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||'dist'); const base='https://deck-test.invalid'+(fs.readFileSync(path.join(root,'index.html'),'utf8').match(/src="(\/[^"\s]+\/)?assets\/index-/)?.[1]||'/');
function scan(el) {
 const a=el.getBoundingClientRect(); const k=a.width/el.clientWidth;
 const bad=[];const label=e=>e.tagName.toLowerCase()+'.'+(typeof e.className==='string'?e.className:'').split(' ').slice(0,2).join('.')+':'+(e.textContent||'').trim().slice(0,55);
 const bounds=(r,l,clip=a)=>{if(r.height<.4||r.width<.4)return;const d=[clip.left-r.left,r.right-clip.right,clip.top-r.top,r.bottom-clip.bottom].map(x=>Math.round(x/k)); if(Math.max(...d)>3)bad.push([l,d]);};
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){const w=walker.currentNode,e=w.parentElement;if(!w.textContent.trim()||e.closest('svg,script,style,[aria-hidden=true]')||getComputedStyle(e).visibility!=='visible')continue; const range=document.createRange();range.selectNodeContents(w);for(const r of range.getClientRects()){bounds(r,label(e)); let par=e;while(par!==el){let c=getComputedStyle(par);if(c.overflowY==='hidden'||c.overflowY==='clip'){const box=par.getBoundingClientRect();if(r.bottom>box.bottom+k*4)bounds(r,'internal '+label(e)+' @ '+label(par),box)}par=par.parentElement;}}}
 for(const e of el.querySelectorAll('img,svg,canvas,iframe,video,button,input,select')){if(e.closest('[aria-hidden=true]')||e.ownerSVGElement||getComputedStyle(e).visibility!=='visible')continue;bounds(e.getBoundingClientRect(),label(e));}
 return {w:el.clientWidth,h:el.clientHeight,rect:[a.x,a.y,a.width,a.height],viewport:[innerWidth,innerHeight],bad:[...new Map(bad.map(v=>[JSON.stringify(v),v])).values()].slice(0,32)};
}
(async()=>{const exe=process.env.CHROME_PATH || (process.platform==='win32' && fs.existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : undefined);const b=await chromium.launch({executablePath:exe});try{const results=[];const widths=[[1280,800],[390,844],[844,390],[320,568]];
await Promise.all(widths.map(async ([width,height])=>{const p=await b.newPage({viewport:{width,height},deviceScaleFactor:width<500?3:1, isMobile:width!==1280,hasTouch:width!==1280});
await p.route('**/*',async r=>{let u=new URL(r.request().url());if(u.origin!=='https://deck-test.invalid')return r.abort();let rel=decodeURIComponent(u.pathname.slice(new URL(base).pathname.length));let f=path.resolve(root,rel||'index.html');if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(fs.existsSync(f)&&fs.statSync(f).isFile())await r.fulfill({path:f});else if(r.request().isNavigationRequest())await r.fulfill({path:path.join(root,'index.html')});else await r.fulfill({status:404,body:'not found'});});
for(let n=1;n<=61;n++){await p.goto(base+(n===1?'':n),{waitUntil:'domcontentloaded'});const loc=p.locator('.slidev-page-'+n+' .slidev-layout').first();await loc.waitFor();await loc.locator('h1').first().waitFor();await p.evaluate(()=>document.fonts.ready);const d=await loc.evaluate(scan);results.push({width,n,state:'initial',...d});const sequence={7:['Ver tudo'],27:['2 · Consulta, chave e valor'],40:['Abrir os dois avisos','Citar aviso C'],43:['Sem permissão'],46:['1 · Descobrir ferramentas','2 · Chamar consulta'],47:['ID válido'],49:['Fonte indisponível'],55:['Quadro fora do ar']}[n]||[];
for(const name of sequence)await loc.getByRole('button',{name,exact:true}).click();
if(n===37){
  const advance=loc.getByRole('button',{name:'Próxima etapa do RAG',exact:true});
  const output=loc.locator('.rag-run-output');
  for(const [label,first] of [['Aplicação inicia a busca',/aplicação envia/],['LLM pede a busca',/LLM pede.*aplicação valida/]]){
    await loc.getByRole('button',{name:label,exact:true}).click();
    if(!first.test(await output.innerText()))throw Error('Quem inicia a busca não ficou explícito');
    await advance.click();
    if(!/trecho do aviso B/.test(await output.innerText()))throw Error('A busca precisa devolver o trecho');
    await advance.click();
    if(!/LLM a pergunta e o trecho/.test(await output.innerText()))throw Error('O contexto não chegou ao modelo');
    await advance.click();
    if(!/20h, segundo o aviso B/.test(await output.innerText()))throw Error('Faltou resposta com fonte');
    results.push({width,n,state:label,...await loc.evaluate(scan)});
  }
}
if(n===38){
  if(await loc.locator('.rag-bad-chunk').count())throw Error('O corte ruim apareceu antes da definição de chunk');
  await loc.getByRole('button',{name:'Ver o corte incompleto',exact:true}).click();
  if(!await loc.locator('.rag-bad-chunk').isVisible())throw Error('O exemplo de corte ficou oculto');
  results.push({width,n,state:'corte incompleto',...await loc.evaluate(scan)});
}
if(n===40){
  if(await loc.locator('.rag-context').count())throw Error('Horizonte entrou no contexto de Aurora');
  if(!/Horizonte.*não dá para confirmar/.test(await loc.locator('.rag-output').innerText()))throw Error('O erro de turma não ficou explícito');
  await loc.getByRole('button',{name:'Sem fonte aplicável',exact:true}).click();
  if(await loc.locator('.rag-context').count()||!/Não posso confirmar/.test(await loc.locator('.rag-output').innerText()))throw Error('A falta de fonte precisa ficar como incerteza');
  await loc.getByRole('button',{name:'Citar aviso B',exact:true}).click();
  if(!/20h.*Aurora/.test(await loc.locator('.rag-context').innerText()))throw Error('O aviso aprovado não entrou no contexto');
  if(!/Resposta do LLM.*20h, segundo o aviso B/.test(await loc.locator('.rag-output').innerText()))throw Error('Faltou separar a resposta da entrada');
}
if(n===45||n===46){
  if(await loc.locator('.mcp-host').getByText('Cliente MCP',{exact:true}).count()!==1)throw Error('Cliente MCP fora do host');
}
if(n===46){
  const output=loc.locator('[data-catalog-output]');
  if(!/19h/.test(await output.innerText()))throw Error('A consulta Aurora não retornou a agenda');
  await loc.locator('select').selectOption({label:'Sem correspondência'});
  await loc.getByRole('button',{name:'2 · Chamar consulta',exact:true}).click();
  if(!/Nenhuma ocorrência/.test(await output.innerText()))throw Error('O catálogo vazio devolveu dados');
  results.push({width,n,state:'empty',...await loc.evaluate(scan)});
}
if(n===9){
  await p.evaluate(() => { Math.random = () => 0.4995; });
  await loc.getByRole('button',{name:'Sortear próxima letra',exact:true}).click();
  if(await loc.getByTestId('markov-digram').innerText()!=='A → O'||
     await loc.getByTestId('markov-history').innerText()!=='A')
    throw Error('O sorteio alterou a sequência antes de Usar');
  results.push({width,n,state:'digrama proposto',...await loc.evaluate(scan)});
  await loc.getByRole('button',{name:'Usar letra sorteada',exact:true}).click();
  if(await loc.getByTestId('markov-context').innerText()!=='O'||
     await loc.getByTestId('markov-history').innerText()!=='AO')
    throw Error('Usar não acrescentou a letra nem atualizou a régua');
  results.push({width,n,state:'digrama aplicado',...await loc.evaluate(scan)});
  await loc.getByRole('button',{name:'Reiniciar',exact:true}).click();
  if(await loc.getByTestId('markov-history').innerText()!=='A')
    throw Error('Reiniciar não restaurou a sequência inicial');
}
if(n===47){
  const platform=loc.getByRole('button',{name:'Claude',exact:true});
  await platform.click();
  if(!/Customize.*Connectors/.test(await loc.locator('.integration-path').innerText()))throw Error('O caminho Claude não foi apresentado');
  results.push({width,n,state:'claude',...await loc.evaluate(scan)});
  await loc.getByRole('button',{name:'ChatGPT',exact:true}).click();
  if(!/Plugins.*MCP/.test(await loc.locator('.integration-path').innerText()))throw Error('O caminho ChatGPT não foi apresentado');
  await loc.getByRole('button',{name:'Fora do escopo',exact:true}).click();
  if(!/403.*negada/.test(await loc.innerText()))throw Error('O ensaio confundiu negação com ausência de registro');
  const guide=await loc.getByRole('link',{name:/Abrir guia e ensaio local/}).getAttribute('href');
  if(!guide.endsWith('oficina-skills/#conectar'))throw Error('O exercício de integração não abre no guia');
  for(const file of ['index.html','conferir-aviso.zip','conferir-aviso/SKILL.md']){
    if(!fs.existsSync(path.join(root,'oficina-skills',file)))throw Error('O build não contém '+file);
  }
  results.push({width,n,state:'integração e limite',...await loc.evaluate(scan)});
}
if(n===52||n===53){
  const cases=n===52?[
    ['Quadro confirma 20h',/20h · cite o aviso B/,/2 de 2/],
    ['Cancelamento oficial',/Cancelada · cite o aviso C2/,/2 de 2/],
    ['Quadro fora do ar',/status não verificado/,/2 de 2/],
    ['Agenda já atualizada',/Agenda e aviso B coincidem/,/1 de 2/]
  ]:[
    ['Sem acesso ao quadro',/falta de permissão/,/1 de 2/],
    ['Apenas uma consulta',/limite de consultas/,/1 de 1/]
  ];
  for(const [choice,decision,count] of cases){
    await loc.getByRole('button',{name:choice,exact:true}).click();
    await loc.getByRole('button',{name:'Iniciar execução',exact:true}).click();
    const advance=loc.getByRole('button',{name:'Próxima decisão',exact:true});
    for(let i=0;i<2&&await advance.count();i++)await advance.click();
    const outcome=await loc.locator('.agent-state').innerText();
    if(!decision.test(outcome)||!count.test(outcome))throw Error('Agente apresentou decisão ou número de consultas incorreto: '+choice);
    results.push({width,n,state:choice,...await loc.evaluate(scan)});
  }
}
if(n===58){
  const notebook=loc.getByRole('link',{name:/Baixar notebook Jupyter/});
  if(!/oficina-agentes\/aurora\.ipynb$/.test(await notebook.getAttribute('href')))
    throw Error('O notebook da oficina não está acessível a partir do slide');
  if(!fs.existsSync(path.join(root,'oficina-agentes','aurora.ipynb')))throw Error('O build não contém o notebook');
}
const next=loc.getByRole('button',{name:'Próximo passo',exact:true});if(n>=35)for(let i=0;i<6&&await next.count();i++)await next.click();
if(n===44){
  if(await loc.locator('.skill-sheet li').count()!==3||await loc.locator('.skill-cases p').count()!==2)throw Error('A skill não foi reaplicada aos dois avisos');
}
if(n===42&&await loc.locator('.tool-trip .current').innerText()!=='Contexto do modelo')throw Error('O retorno não foi destacado no contexto');
if(sequence.length)results.push({width,n,state:'interaction',...await loc.evaluate(scan)});
if(n===16){const frame=p.frameLocator('.slidev-page-16 iframe');const foot=frame.locator('footer');await foot.waitFor();const vertical=await foot.evaluate(e=>Math.round(e.getBoundingClientRect().bottom-innerHeight));if(vertical>2)results.push({width,n,state:'flappy',bad:[['footer',vertical]]});}
const chk=loc.getByRole('button',{name:'Conferir resposta',exact:true});if(await chk.count()){await chk.evaluate(e=>e.click());results.push({width,n,state:'answer',...await loc.evaluate(scan)});} }
await p.close();}));const failures=results.filter(x=>x.bad.length);
console.log(`Slide canvas check: ${results.length} states across ${widths.length} viewports.`);
if(failures.length){console.error(JSON.stringify(failures,null,2));process.exitCode=1;}
}finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1)});

