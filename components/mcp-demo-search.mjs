export const initialQuery = 'sombra em praças'

const catalog = [
  { title: 'Sombra e desenho urbano', author: 'Lia Fictícia', year: '2024', topics: 'praças sombra urbanismo' },
  { title: 'Árvores em espaços públicos', author: 'Rui Exemplo', year: '2022', topics: 'árvores paisagem' },
  { title: 'Conforto térmico em praças', author: 'Samira Modelo', year: '2021', topics: 'sombra praças clima' },
]
const common = new Set(['a','as','o','os','de','da','das','do','dos','e','em','na','nas','no','nos'])
function terms(value) {
  return (value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().match(/[a-z0-9]+/g) || [])
    .filter(word => !common.has(word))
}
export function matchCatalog(query) {
  const q=terms(query)
  if (!q.length) return []
  return catalog.filter(item => {
    const words=new Set(terms(item.title+' '+item.topics))
    return q.every(term=>words.has(term))
  })
}
