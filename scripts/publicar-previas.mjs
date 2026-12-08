import { spawnSync } from 'node:child_process'
import { access, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'

const reserved = new Set(['main','ia-devops','aulas','puc-2025','pilotos','assets','aulas-assets','puc','previas','index.html','404.html','cname','videos','data','abertura','oficina-mcp','flappy-canonical'])
const privateLink = String.raw`https?://(?:drive\.google\.com/file/d/|docs\.google\.com/(?:document|presentation|spreadsheets)/d/|chatgpt\.com/(?:api/library/|space/)|mail\.google\.com/|[\w.-]+\.trycloudflare\.com(?:/|\b)|localhost\b|127\.0\.0\.1\b)[^\s<>"')]*`
const marker = /(?:^|\s)#publish(?:\s|$)/
const requestName = 'Solicitação #publish'
function branchPath(branch) {
  const parts = branch.split('/')
  if (reserved.has(parts[0].toLowerCase()) || parts.some(p => !/^[a-z0-9][a-z0-9_.-]*$/i.test(p))) return null
  return parts.join('/')
}

function command(args, options = {}) {
  const result = spawnSync(args[0], args.slice(1), { encoding: 'utf8', maxBuffer: 32*1024*1024, ...options })
  if (result.status !== 0) throw new Error(`${args[0]} falhou (${result.status}): ${result.stderr ?? ''}`, { cause: result.error })
  return result.stdout?.trim()
}

function shaOk(sha) {
  return typeof sha === 'string' && /^[0-9a-f]{40}$/.test(sha)
}

export function selectRequests(runs, refs, isAncestor, message) {
  const releases = new Map()
  const newestFirst = [...runs].sort((a,b) => b.id - a.id)
  for (const run of newestFirst) {
    const branch = run.head_branch
    if (!branch || !refs.has(branch) || releases.has(branch) || !branchPath(branch)) continue
    if (run.event !== 'push' || run.conclusion !== 'success' || run.display_title !== requestName || !shaOk(run.head_sha)) continue
    if (!isAncestor(run.head_sha, refs.get(branch)) || !marker.test(message(run.head_sha))) continue
    releases.set(branch, run.head_sha)
  }
  return [...releases].sort(([a],[b]) => a.localeCompare(b))
}

export function publicSource(markdown) {
  // O texto de referência é mantido quando seu endereço exige autenticação.
  return markdown
    .replace(new RegExp('<a href="('+privateLink+')"[^>]*>([^<]*)</a>', 'gi'),
      (_,url,label) => label===url ? 'Referência de acesso restrito' : label)
    .replace(new RegExp('\\[([^\\]\\n]+)\\]\\(('+privateLink+')\\)', 'gi'), '$1')
    .replace(new RegExp(privateLink,'gi'), 'referência de acesso restrito')
}

const html = s => s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const template = (title,body)=>`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${html(title)}</title><style>body{font:1.15rem/1.55 system-ui,sans-serif;max-width:46rem;margin:8vh auto;padding:0 1.3rem;color:#153448}a{color:#195987}li{margin-block:1rem}small{display:block;color:#426272}</style><main><h1>${html(title)}</h1>${body}</main></html>`

async function exists(name) {
  try { await access(name); return true } catch (err) { if (err.code === 'ENOENT') return false; throw err }
}

async function buildDeck(tree, output, base, install = true) {
  const entry=join(tree,'slides.md')
  await writeFile(entry,publicSource(await readFile(entry,'utf8')))
  if(install) {
    command(['npm','ci','--ignore-scripts','--no-audit','--no-fund'],{cwd:tree,stdio:'inherit'})
    command(['npm','audit','--audit-level=high'],{cwd:tree,stdio:'inherit'})
  }
  command(['npm','run','build','--','--base',base,'--out',output,'--router-mode','hash'],
          {cwd:tree,stdio:'inherit'})
  const index=await readFile(join(output,'index.html'),'utf8')
  if(!index.includes(base+'assets/')) throw Error('Base da prévia incorreta: '+base)
  for(const filename of await readdir(output,{recursive:true})) {
    if(!/\.(?:html|js|css|json)$/u.test(filename)) continue
    const content=await readFile(join(output,filename),'utf8')
    if(new RegExp(privateLink,'i').test(content)) throw Error('Referência restrita encontrada em '+filename)
  }
}

async function mountPreview({branch,sha,tree,output,base,install=true}) {
  const path=branchPath(branch)
  if(!path || !shaOk(sha)) throw Error('Branch ou revisão inválida.')
  const branchRoot=resolve(output,path)
  if(!branchRoot.startsWith(resolve(output)+sep)) throw Error('Caminho de publicação inválido.')
  if(await exists(join(branchRoot,'index.html'))) throw Error('A prévia colide com uma rota existente: '+path)
  await mkdir(branchRoot,{recursive:true})
  await buildDeck(tree,branchRoot,base+path+'/',install)
}

async function main() {
  const [dest,base] = process.argv.slice(2)
  if(!dest || !/^\/(?:[a-z0-9_.-]+\/)*$/i.test(base ?? '')) throw Error('Informe a saída e uma base absoluta do Pages.')
  const output=resolve(dest)
  const releases = []
  if(process.env.PUC_PAGES_LOCAL_TREE) {
    const branch=process.env.PUC_PAGES_LOCAL_BRANCH ?? 'dev'
    const sha='0000000000000000000000000000000000000000'
    await mountPreview({branch,sha,tree:resolve(process.env.PUC_PAGES_LOCAL_TREE),output,base,install:false})
    releases.push([branch,sha])
  } else {
    const repo=process.env.GITHUB_REPOSITORY
    if(!repo || !/^[\w.-]+\/[\w.-]+$/.test(repo)) throw Error('GITHUB_REPOSITORY ausente ou inválido.')
    const pages=JSON.parse(command(['gh','api','--paginate','--slurp',
      `repos/${repo}/actions/workflows/solicitar-previa-pages.yml/runs?event=push&status=success&per_page=100`]))
    const refs=new Map(command(['git','for-each-ref','--format=%(refname:strip=3) %(objectname)','refs/remotes/origin'])
      .split('\n').map(l=>l.split(' ')))
    const isAncestor=(a,b)=>spawnSync('git',['merge-base','--is-ancestor',a,b],{stdio:'ignore'}).status===0
    const candidates=selectRequests(pages.flatMap(x=>x.workflow_runs),refs,isAncestor,sha=>command(['git','show','-s','--format=%B',sha]))
    // Cada build usa um snapshot, sem token de consulta da API do Actions.
    delete process.env.GH_TOKEN
    delete process.env.GITHUB_TOKEN
    for(const [branch,sha] of candidates) {
      const temp=await mkdtemp(join(tmpdir(),'puc-pages-'))
      try {
        const archive=join(temp,'source.tar')
        const tree=join(temp,'tree')
        await mkdir(tree)
        command(['git','archive','--format=tar','-o',archive,sha])
        command(['tar','-xf',archive,'-C',tree])
        await mountPreview({branch,sha,tree,output,base})
        releases.push([branch,sha])
      } finally {
        await rm(temp,{recursive:true,force:true})
      }
    }
  }
  const index=join(output,'previas','index.html')
  await mkdir(join(output,'previas'),{recursive:true})
  const links=releases.map(([branch,sha])=>`<li><a href="${html(base+branchPath(branch)+'/')}">${html(branch)}</a><small>${sha.slice(0,12)}</small></li>`).join('')
  await writeFile(index,template('Prévias de IA para Amigos',
    (links?`<ul>${links}</ul>`:'<p>As prévias são publicadas por um push com #publish.</p>')+`<p><a href="${html(base)}">Abrir o curso</a></p>`))
  console.log(`${releases.length} prévia(s) preparada(s) para o Pages.`)
}

if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) await main()
