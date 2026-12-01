# Roteiro separado do vídeo de Markov

## Escopo

Este documento descreve somente o vídeo Manim de Markov e Brás Cubas.
Não é roteiro de slides e não autoriza alterar o deck, a numeração, o player
ou a publicação.

Versão observada:

- arquivo: `Markov-Bras-Cubas-texto-continuo.mp4`
- duração: 162,4 s
- resolução: 1280×720
- quadros: 4.872
- SHA-256: `0d67e869b77e4ac8372d486ce7a97d3df791a8d533cbe39970b523126cfebf4e`
- fonte correspondente: `brascubas.py`, Manim Community 0.22.1
- corpus: corpo integral de *Memórias Póstumas de Brás Cubas*

## Ideia do vídeo

Uma letra viaja por vez até a posição da letra seguinte na matriz. O par
indica o endereço da transição; a linha mostra a distribuição que vai sendo
formada. Primeiro vemos poucos pares devagar, depois a matriz inteira é
preenchida, e só então a mesma matriz muda de cor para altura. A régua e o
sorteio vêm depois da matriz. Por fim, as pseudo-palavras são construídas
visivelmente, caixa por caixa e letra por letra.

A ordem visual é importante:

1. exemplo simples de vogal/consoante;
2. pares individuais e faixas de uma linha;
3. repetição da mesma linha;
4. matriz 2D com texto legível;
5. aceleração do preenchimento;
6. matriz completa e destaque Q→U;
7. mesmas células ganhando altura e giro da câmera;
8. régua de sorteio;
9. pseudo-palavras formando-se letra por letra.

## Roteiro cena a cena

### 00 — A ordem deixa pistas

**O que aparece:** CANTAR separado em vogais e consoantes, com legenda
visual. Depois, CONSOANTE entra letra por letra.

**O que se ensina:** a ordem das letras cria relações observáveis. O exemplo
não é ainda uma estimativa do livro; é uma preparação intuitiva.

**Ação:** cada par consecutivo é destacado. A linha “depois de vogal” ou
“depois de consoante” recebe a contagem correspondente. O embaralhamento
mantém as mesmas letras, mas muda as vizinhanças.

**Preservar:** a explicação explícita de que mudar a ordem muda os pares.
Não transformar esse exemplo em estatística do romance.

### 01 — Lendo o início do romance

**O que aparece:** o início normalizado do corpus, em maiúsculas e sem
acentos. Dois caracteres ficam destacados como par.

**O que se ensina:** uma transição tem uma letra atual e uma próxima letra.
Cada par entra na linha da letra atual.

**Ação:** mostrar alguns pares em ritmo de leitura. A letra seguinte sai do
texto, viaja até a faixa da linha e a faixa é redesenhada com a contagem.

**Preservar:** a linha inteira representa 100% depois do primeiro registro.
Antes de observar um par, a linha deve aparecer como “ainda sem pares
observados”.

### 02 — Quando a mesma letra reaparece

**O que aparece:** apenas a linha E, acompanhada das ocorrências de E no
texto.

**O que se ensina:** a mesma letra pode receber várias próximas letras; a
distribuição cresce e muda conforme novas ocorrências chegam.

**Ação:** repetir E→S, E→M e outras ocorrências em ordem. Cada letra viaja
individualmente para a sua faixa; a faixa se redimensiona depois que a
contagem entra.

**Preservar:** a visão agregada da linha. Não substituir a faixa por uma
coluna independente para cada apresentação.

### 03 — Do par à matriz inteira

**O que aparece:** a matriz 26×26 completa à esquerda e o trecho normalizado
à direita. A linha é a letra atual; a coluna é a próxima letra.

**O que se ensina:** cada par possui um endereço na matriz.

**Ação:** o texto corre da direita para a esquerda em ritmo de leitura. Uma
letra por vez é destacada; a letra seguinte viaja até sua célula. A célula
recebe um foco e a linha correspondente escurece proporcionalmente à
contagem.

**Preservar:** texto legível, matriz fixa à esquerda, pares completos e
movimento individual. Não mostrar somente as duplas sem o texto.

### 04 — Agora aceleramos, ainda em 2D

**O que aparece:** a mesma matriz 2D e o texto continuam presentes.

**O que se ensina:** depois de entender o mecanismo, podemos preencher mais
rapidamente sem mudar a regra.

**Ação:** os pares entram em rajadas progressivas. O texto ainda aparece como
contexto; a matriz continua recebendo as células e linhas afetadas. A
aceleração acontece somente depois da demonstração lenta dos primeiros pares.

**Preservar:** a pausa e a compreensão da matriz antes da aceleração. Não
começar rápido demais nem remover o texto para economizar renderização.

### 05 — A matriz do livro inteiro

**O que aparece:** a matriz completa com as proporções calculadas sobre o
corpo integral do livro. Q→U fica destacado em vermelho.

**O que se ensina:** agora não estamos mais vendo apenas as primeiras
ocorrências; a distribuição final vem do corpus inteiro.

**Ação:** apresentar “Q→U”, a contagem desse par na linha Q, o total de pares
e a convenção de contar transições dentro das palavras.

**Preservar:** Brás Cubas, os dados auditáveis e a contagem factual já
aprovada. Não trocar corpus nem reintroduzir Monte Carlo.

### 06 — A mesma matriz ganha altura

**O que aparece:** a matriz permanece no mesmo lugar; as células passam a
ganhar altura.

**O que se ensina:** a cor representa contagens/proporções na visão 2D; a
altura representa a proporção de cada transição na visão 3D.

**Ação:** declarar visualmente que os dados não mudaram. Só depois que a
matriz 2D está completa, as células recebem altura e a câmera gira
suavemente.

**Preservar:** a continuidade espacial. Não girar a matriz “do nada” antes de
mostrar que as mesmas células estão sendo elevadas.

### 07 — Como sorteamos a próxima letra?

**O que aparece:** a linha A convertida em uma régua de 1 a 1.000.

**O que se ensina:** faixas maiores correspondem a transições mais frequentes;
um número sorteado seleciona uma faixa.

**Ação:** primeiro, mostrar um número dado pela turma, 500, caindo no intervalo
correspondente. Depois, substituir pelo sorteio pseudoaleatório e revelar a
letra escolhida.

**Preservar:** intervalos, marcador, número sorteado e explicação de que cada
número tem a mesma chance.

### 08 — Uma pseudopalavra nasce letra por letra

**O que aparece:** primeiro sorteia-se o comprimento. Depois aparecem caixas
vazias, que são preenchidas uma por vez.

**O que se ensina:** a próxima letra depende do contexto anterior; a geração
repete o mesmo processo até atingir o comprimento sorteado.

**Ação detalhada:**

1. mostrar a régua de comprimentos;
2. destacar o comprimento sorteado;
3. criar as caixas vazias;
4. sortear a primeira letra pela distribuição de iniciais;
5. revelar a letra junto ao intervalo;
6. mover a letra até a primeira caixa;
7. usar a linha da letra anterior para sortear a próxima;
8. repetir até completar a sequência;
9. manter o prefixo visível: V → VI → VIG, por exemplo;
10. deixar a palavra completa em pausa antes da próxima amostra;
11. ao final, mostrar as cinco saídas juntas.

**Preservar:** a formação visível das pseudo-palavras. As primeiras saídas
devem ser lentas o suficiente para acompanhar cada letra. Algumas saídas
podem coincidir com palavras reais; o algoritmo não faz essa distinção.

## Ritmo

- abertura vogal/consoante: observação e leitura;
- pares individuais: uma transição por vez, com pausa após a atualização;
- repetição da linha E: manter o tempo para perceber a mudança de proporção;
- matriz 2D: primeiros 27 pares em ritmo legível;
- preenchimento restante: aceleração progressiva;
- matriz completa: pausa antes de mudar de representação;
- 3D: transformação contínua no mesmo lugar;
- régua: dois exemplos, primeiro controlado e depois sorteado;
- pseudo-palavras: cada letra visível antes do próximo sorteio.

## O que não deve ser alterado

- Não editar os slides nesta revisão.
- Não transformar este vídeo em explicação slide a slide.
- Não trocar o corpus de Brás Cubas.
- Não remover o texto da cena da matriz.
- Não substituir faixas de distribuição por colunas isoladas.
- Não acelerar o começo nem a formação das pseudo-palavras.
- Não introduzir a representação 3D sem a matriz 2D completa.
- Não fazer a câmera girar sem uma frase/legenda que explique a mudança.
- Não deixar letras aparecerem prontas nas caixas.
- Não regenerar ou publicar outro MP4 antes de comparar com a versão acima.

## Critério de preservação

Uma nova renderização só deve ser considerada equivalente se mantiver:

- a mesma ordem dos capítulos;
- a matriz à esquerda e o texto como contexto;
- uma letra viajando por vez na fase lenta;
- faixas agregadas atualizadas;
- aceleração apenas depois da compreensão;
- passagem explícita da cor para a altura;
- Q→U destacado;
- régua antes do sorteio;
- prefixos das pseudo-palavras visíveis;
- corpus e dados de Brás Cubas intactos.
