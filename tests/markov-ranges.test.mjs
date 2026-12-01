import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { rangesFor, choose, alphabet, sampleWord } from '../components/markov-ranges.mjs'

const { pairs: matrix, triples } = JSON.parse(await readFile(new URL('../data/bras-agregados.json', import.meta.url), 'utf8'))
assert.equal(Object.values(matrix).flat().reduce((a,b)=>a+b), 216158)
for (const letter of alphabet) {
  const row = rangesFor(matrix, letter)
  assert.equal(row[0].start, 1)
  assert.equal(row.at(-1).end, 1000)
  assert.equal(row.reduce((n,r)=>n+r.length, 0), 1000)
  for (const [j, r] of row.entries()) {
    assert.equal(choose(row, r.start).letter, r.letter)
    assert.equal(choose(row, r.end).letter, r.letter)
    if (j) assert.equal(row[j-1].end + 1, r.start)
  }
}
const a = rangesFor(matrix, 'A')
assert.deepEqual(choose(a, 500), { letter:'O', start:452, end:573, length:122, index:14, n:500 })
assert.equal(choose(a, 1).letter, 'B')
assert.equal(choose(a, 1000).letter, 'Z')
for(const invalid of [0,1001,'',1.5,'3e2','+8']) assert.equal(choose(a, invalid),undefined)
let seq='A'
for(const n of [500,854,147,868]) seq+=choose(rangesFor(matrix, seq.at(-1)),n).letter
assert.equal(seq,'AOTAS')
console.log('26 linhas válidas e contíguas; limites 1 e 1000, rejeições e sequência AOTAS verificados.')
assert.equal(Object.values(triples).flat().reduce((a,b)=>a+b),161419)
assert.equal(Object.keys(triples).length, 363)
assert.equal(triples.QU.reduce((a,b)=>a+b),3392)
assert.equal(triples.OU.reduce((a,b)=>a+b),1034)
assert.equal(choose(rangesFor(triples,'QU'),500).letter,'E')
assert.equal(choose(rangesFor(triples,'OU'),500).letter,'T')
assert.equal(triples.QQ,undefined)
for (const context of Object.keys(triples)) {
  const ranges = rangesFor(triples, context)
  assert.equal(ranges.reduce((n,r)=>n+r.length,0),1000)
}
console.log('Trigramas: cobertura, contagens e exemplo QU/OU verificados.')
for (const [data, context, letter, start, end] of [
  [matrix, 'U', 'L', 484, 533],
  [triples, 'QU', 'E', 91, 928],
  [triples, 'OU', 'T', 484, 862],
]) {
  const hit = choose(rangesFor(data, context), 500)
  assert.deepEqual([hit.letter, hit.start, hit.end], [letter, start, end])
}
for (const [draws, digram, trigram] of [
  [[113,271,389], 'QUDEN', 'QUEJA'],
  [[500,167,703], 'QULAR', 'QUEIT'],
  [[797,337,622], 'QUPER', 'QUELL'],
]) {
  assert.equal(sampleWord(matrix, 'QU', 1, draws), digram)
  assert.equal(sampleWord(triples, 'QU', 2, draws), trigram)
}
assert.equal(sampleWord(triples, 'QQ', 2, [500]), 'QQ')
