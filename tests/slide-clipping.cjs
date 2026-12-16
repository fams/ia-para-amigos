const { chromium } = require('playwright'), fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||'dist'); const base='https://deck-test.invalid'+(fs.readFileSync(path.join(root,'index.html'),'utf8').match(/src="(\/[^"\s]+\/)?assets\/index-/)?.[1]||'/');
function scan(el) {
 const a=el.getBoundingClientRect(); const k=a.width/el.clientWidth;
 const bad=[];const label=e=>e.tagName.toLowerCase()+'.'+(typeof e.className==='string'?e.className:'').split(' ').slice(0,2).join('.')+':'+(e.textContent||'').trim().slice(0,55);
 const bounds=(r,l,clip=a)=>{if(r.height<.4||r.width<.4)return;const d=[clip.left-r.left,r.right-clip.right,clip.top-r.top,r.bottom-clip.bottom].map(x=>Math.round(x/k)); if(Math.max(...d)>3)bad.push([l,d]);};
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){const w=walker.currentNode,e=w.parentElement;if(!w.textContent.trim()||e.closest('svg,script,style,[aria-hidden=true]')||getComputedStyle(e).visibility!=='visible')continue; const range=document.createRange();range.selectNodeContents(w);for(const r of range.getClientRects()){bounds(r,label(e)); let par=e;while(par!==el){let c=getComputedStyle(par);if(c.overflowY==='hidden'||c.overflowY==='clip'){const box=par.getBoundingClientRect();if(r.bottom>box.bottom+k*4)bounds(r,'internal '+label(e)+' @ '+label(par),box)}par=par.parentElement;}}}
 for(const e of el.querySelectorAll('img,svg,canvas,iframe,video,button,input,select')){if(e.closest('[aria-hidden=true]')||e.ownerSVGElement||getComputedStyle(e).visibility!=='visible')continue;bounds(e.getBoundingClientRect(),label(e));}
 for(const e of el.querySelectorAll('.aula svg text')){
 const box=e.ownerSVGElement.getBoundingClientRect();
 bounds(e.getBoundingClientRect(),'rótulo SVG '+label(e),box)
}
const mid=el.querySelector('.aula .miolo,.oficina main'),end=el.querySelector('.aula footer,.oficina footer')
if(mid&&end)for(const item of mid.children)if(item.getBoundingClientRect().bottom>end.getBoundingClientRect().top+2*k)bad.push(['overlap footer',label(item)])
return {w:el.clientWidth,h:el.clientHeight,rect:[a.x,a.y,a.width,a.height],viewport:[innerWidth,innerHeight],bad:[...new Map(bad.map(v=>[JSON.stringify(v),v])).values()].slice(0,32)};
}
(async()=>{const exe=process.env.CHROME_PATH || (process.platform==='win32' && fs.existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : undefined);const b=await chromium.launch({executablePath:exe});try{const results=[];const widths=[[1280,800],[390,844],[844,390],[320,568]];
await Promise.all(widths.map(async ([width,height])=>{const p=await b.newPage({viewport:{width,height},deviceScaleFactor:width<500?3:1, isMobile:width!==1280,hasTouch:width!==1280});
await p.route('**/*',async r=>{let u=new URL(r.request().url());if(u.origin!=='https://deck-test.invalid')return r.abort();let rel=decodeURIComponent(u.pathname.slice(new URL(base).pathname.length));let f=path.resolve(root,rel||'index.html');if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(fs.existsSync(f)&&fs.statSync(f).isFile())await r.fulfill({path:f});else if(r.request().isNavigationRequest())await r.fulfill({path:path.join(root,'index.html')});else await r.fulfill({status:404,body:'not found'});});
for(let n=1;n<=63;n++){await p.goto(base+(n===1?'':n),{waitUntil:'domcontentloaded'});const loc=p.locator('.slidev-page-'+n+' .slidev-layout').first();await loc.waitFor();await loc.locator('h1').first().waitFor();await p.evaluate(()=>document.fonts.ready);const d=await loc.evaluate(scan);results.push({width,n,state:'initial',...d});const sequence={
  4:['Mostrar duas possibilidades'],5:['10','100','1.000'],8:['Ver tudo'],19:['Revelar gabarito'],22:['Mostrar previsões e gabarito'],
  25:['Trocar tamanho por valor financeiro'],28:['Ficou ou ficaram?','Trocar para “As chaves”','Ficou ou ficaram?'],
  30:['2 · Consulta, chave e valor','3 · A pista na frase','Mudar singular e plural'],
  31:['Revelar a próxima palavra'],32:['Usar palavra','Usar palavra','Completar com o final combinado'],
  34:['Em qual bairro?'],35:['Dar um ponto por referência existente'],36:['Examinar o contexto'],37:['Ver uma resposta possível'],
  38:['Encurtar P1'],39:['Qual foi o gasto com plantio e mudas?'],40:['Buscar trecho','Montar contexto','Gerar resposta'],
  41:['Nome da praça','Conferir resposta'],42:['Validar pedido','Executar consulta','Devolver ao modelo'],
  44:['Definir o escopo','Escrever os passos'],45:['Turma Mar','Ver decisão esperada'],
  47:['1. Descobrir ferramentas'],48:['ID válido'],49:['Abrir aviso das 15h'],50:['Ler a agenda'],
  52:['Como o modelo escreve a proposta?'],55:['Guardar o procedimento'],56:['Conferir as três respostas'],
  57:['Ver resultado da auditoria'],58:['Negócios','Simular falha'],62:['Revelar gabarito'],63:['Conferir os cinco pedidos','O que você diria?']
}[n]||[];
const click=async name=>loc.getByRole('button',{name,exact:true}).click({timeout:5500})
const check=async pattern=>{if(!pattern.test(await loc.innerText()))throw Error('Slide '+n+' esperava '+pattern)}
if(n===39){await check(/P1\s*›\s*P2/);await check(/Onde encontro sombra/)}
if(n===49&&/Horizonte/.test(await loc.innerText()))throw Error('C foi revelado cedo demais')
if(n===62&&/Rodada normal/.test(await loc.innerText()))throw Error('Gabarito antecipado')
for(const name of sequence){
  await click(name);
  results.push({width,n,state:name,...await loc.evaluate(scan)})
  if(name==='Montar contexto')await check(/modelo recebe a pergunta e a fonte/)
}
if(n===5)await check(/28,4%/)
if(n===28)await check(/ficaram sobre a mesa/)
if(n===32){
 await check(/Leve a chave\./)
 for(const action of ['Reiniciar','Testar 96','Usar palavra','Usar palavra','Completar com o final combinado'])await click(action)
 await check(/Não esqueça dela\./)
}
if(n===39)await check(/P2\s*›\s*P1/)
if(n===40)await check(/segundo P1/)
if(n===41){
 await check(/não identifica a praça/)
 await click('Retirar P1')
 await click('Conferir resposta')
 await check(/Falta uma fonte/)
 if(/copa das árvores|Segundo P1/i.test(await loc.innerText()))throw Error('P1 continuou disponível')
}
if(n===42)await check(/O modelo recebe o resultado/)
if(n===43)for(const [name,re] of [['Sala 4',/na sala 4/],['Lista vazia',/Não encontrei/],['Leitura negada',/bloqueou/],['Serviço indisponível',/continua sem confirmação/]]){
 await click(name);await click('Conferir resposta');await check(re)
 results.push({width,n,state:name,...await loc.evaluate(scan)})
}
if(n===45){
 await check(/Falta o aviso da Mar/)
 await click('Redação');await click('Ver decisão esperada');await check(/Deixar a skill de fora/)
}
if(n===46&&await loc.locator('.host').getByText('Cliente MCP',{exact:true}).count()!==1)throw Error('Cliente MCP fora do host')
if(n===47){
 if(/Sala 4/.test(await loc.innerText()))throw Error('Descoberta fez a chamada')
 await click('2. Autorizar e consultar');await check(/Sala 4/)
 await loc.locator('select').selectOption({index:1});await click('2. Autorizar e consultar');await check(/Nenhum evento/)
}
if(n===63)await check(/confirmaria o conflito/)
if(n===10){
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
if(n===48){
  await check(/botões não conectam/)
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
if(n===53||n===54){
  const cases=n===53?[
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
if(n===57){
  const notebook=loc.getByRole('link',{name:/Baixar notebook Jupyter/});
  if(!/oficina-agentes\/aurora\.ipynb$/.test(await notebook.getAttribute('href')))
    throw Error('O notebook da oficina não está acessível a partir do slide');
  if(!fs.existsSync(path.join(root,'oficina-agentes','aurora.ipynb')))throw Error('O build não contém o notebook');
}
if(sequence.length)results.push({width,n,state:'interaction',...await loc.evaluate(scan)});
if(n===15){const frame=p.frameLocator('.slidev-page-15 iframe');const foot=frame.locator('footer');await foot.waitFor();const vertical=await foot.evaluate(e=>Math.round(e.getBoundingClientRect().bottom-innerHeight));if(vertical>2)results.push({width,n,state:'flappy',bad:[['footer',vertical]]});}
const chk=loc.getByRole('button',{name:'Conferir resposta',exact:true});if(n===48&&await chk.count()){await chk.evaluate(e=>e.click());results.push({width,n,state:'answer',...await loc.evaluate(scan)});} }
await p.close();}));const failures=results.filter(x=>x.bad.length);
console.log(`Slide canvas check: ${results.length} states across ${widths.length} viewports.`);
if(failures.length){console.error(JSON.stringify(failures,null,2));process.exitCode=1;}
}finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1)});

