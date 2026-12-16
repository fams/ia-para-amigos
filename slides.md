---
theme: none
title: IA para amigos
info: Curso visual, dos fundamentos à construção de agentes.
author: ""
download: false
wakeLock: false
exportFilename: ia-para-amigos
colorSchema: light
transition: fade
mdc: true
fonts:
  sans: Arial
  mono: monospace
  provider: none
drawings:
  persist: false
defaults:
  layout: default
---

<OpeningVignette :scene="1" />

<!--
**A · 00–04 min**

*Aguarde duas respostas antes de mencionar a palavra fonte.*

Se eu perguntar isso agora e o chat me disser “mudou para as oito”, quem aqui mudaria a hora de sair de casa? O que vocês iam pedir antes?

Talvez ele escreva uma resposta impecável. Quero separar duas curiosidades. Como ele escreveu aquela frase? E como eu vou descobrir se posso sair de casa uma hora mais tarde?
-->

---

<OpeningVignette :scene="2" />

<!--
**A · 00–04 min**

*Peça um exemplo à sala. Compare recomendar com escrever.*

O streaming olha para o que eu assisti e sugere um filme.


-->

---

<OpeningVignette :scene="3" />

<!--
**A · 00–04 min**

A gente chama de inteligência artificial um conjunto bem amplo de sistemas que realizam tarefas como reconhecer imagens, recomendar um filme ou produzir texto. O teclado usa o que eu escrevi. Hoje vamos acompanhar o modelo de linguagem de grande porte, o LLM, que gera texto num chat. “Vou chegar mais...” O que apareceu na cabeça de vocês?
-->

---

<PerguntasAula scene="palpites" />

<!--
**A · 00–04 min**

*Peça dois palpites antes de mostrar os finais.*

“Para escapar da chuva, ele abriu o...” Agora, “Para entrar em casa, ele abriu o...” O fim que eu dei a vocês foi exatamente o mesmo. Quem trocou de resposta? Qual palavra lá atrás fez você trocar?

Se você pensou em guarda-chuva e depois em portão, já viu o efeito. Outra resposta também vale. Até aqui a gente tem palpites. Para falar em frequência, vamos precisar contar.

**O que podemos afirmar a partir do voto da sala?**

**Resposta esperada**  
Uma pista anterior mudou as expectativas de algumas pessoas. Ainda não medimos a frequência dessas palavras num livro.

> Vamos voltar no tempo por uma razão bem simples. Se eu trocar a próxima palavra pela próxima letra, consigo mostrar a vocês a conta inteira.
-->

---

<Bolinhas />

<!--
**B · 04–07 min**

*Antes de medir as letras, vamos separar observação e probabilidade. Alterne o modelo e as três amostras. Cada barra muda de caminhos possíveis para contagem de quedas.*

Esta bolinha vai bater nos pinos e cair numa das sete casas. Um sorteio dá um resultado. A distribuição diz como as chances se repartem entre todas as casas. Ela tem de cair em algum lugar. Se eu somar as chances de todas as casas, dá 100%, ou 1.

Vamos olhar a casa do meio. De dez bolinhas, cinco caíram aqui. Então a chance é de 50%? Calma. Cinquenta por cento foi o que aconteceu nessas dez quedas. A isso a gente chama frequência observada.

Com cem, deu 28%. Com mil, 28,4%. A chance calculada para esse tabuleiro ideal é 31,25%. Reparem que continua havendo diferença. A lei dos grandes números diz que, sob condições adequadas, a proporção tende à chance à medida que repetimos o experimento. Ela pode até se afastar por um tempo.
-->

---

<div class="eyebrow markov-eyebrow">1902 → 1906 · A pergunta</div>

# Os resultados precisam ser independentes?

<div class="teaching-goal"><b>De volta a 1906</b><span>No tabuleiro, uma queda não altera a chance da seguinte. E se uma observação influenciar a próxima?</span></div>

<CourseVisuals mode="markov" />

<div class="markov-timeline">
  <div><span>1902 · NEKRASOV</span><b>Independência era necessária?</b><p>Nekrasov defendia que, para a lei dos grandes números funcionar, os resultados precisavam ser independentes.</p></div>
  <div><span>1906 · MARKOV</span><b>Não para toda sequência.</b><p>Markov mostrou que, em certas sequências dependentes, as médias também podem se estabilizar.</p></div>
</div>

<div class="note">Dependência não impede regularidade. Em seguida, Markov procurou um exemplo na literatura.</div>

<div class="markov-source"><a href="https://doi.org/10.1016/j.laa.2003.12.041">Fonte histórica: Basharin, Langville e Naumov (2004)</a></div>

<!--
**B · 04–07 min**

*Aponte o retrato e diferencie a demonstração matemática do levantamento posterior.*

Neste tabuleiro, uma queda não muda a chance da seguinte. Isso é independência. No começo do século passado, discutia-se se ela era indispensável para as médias se estabilizarem. Em 1906, Markov mostrou que certas sequências dependentes também admitem essa regularidade.
-->

---

<div class="eyebrow markov-eyebrow">1913 · O experimento com Pushkin</div>

# A próxima letra depende da anterior?

Em *Evguêni Oniéguin*, Markov marcou **20.000 letras** como vogais ou consoantes.

<div class="markov-history-chart">
  <div class="markov-key"><span>■ Vogal</span><span>■ Consoante</span></div>
  <div class="markov-history-row"><b>Após vogal, 12,8% V</b><div class="markov-history-track" role="img" aria-label="Depois de vogal, cerca de 12,8% de vogais"><i style="width:12.8%"></i><em style="width:87.2%"></em></div></div>
  <div class="markov-history-row"><b>Após consoante, 66,3% V</b><div class="markov-history-track" role="img" aria-label="Depois de consoante, cerca de 66,3% de vogais"><i style="width:66.3%"></i><em style="width:33.7%"></em></div></div>
</div>

<div class="note">Cada barra reúne 100% dos casos que começam no mesmo grupo. As proporções diferentes mostram dependência neste texto.</div>

<div class="markov-source"><a href="https://doi.org/10.1017/S0269889706001074">Fonte: Markov (1913), tradução do texto original</a></div>

<!--
**B · 04–07 min**

*Mostre os denominadores de cada grupo.*

Em 1913 ele examinou 20 mil letras de um texto de Pushkin. Depois de vogal, vieram 12,8% de vogais. Depois de consoante, 66,3%. Quem está dentro dos 100% de cada barra?

**O que mudou entre as duas contagens?**

**Resposta esperada**  
O grupo de partida. Se as letras fossem independentes, esperaríamos aproximadamente a mesma proporção de vogais nos dois grupos. As barras mostram dependência no texto. A demonstração matemática sobre estabilização é uma questão distinta.
-->

---

# O que vem depois de cada letra?

<div class="markov-slide-deck">Abertura do capítulo I de <i>Memórias Póstumas de Brás Cubas</i> (1881). Sem espaços, 16 pares. O filme exclui as duas passagens entre palavras e conta 14.</div>

<CourseVisuals mode="machado" />

<MarkovLetterEvolution />

<!--
**B · 04–07 min**

*Avance A, L e G. Ao passar para o filme, descarte as duas fronteiras entre palavras.*

> Vamos pegar Machado. O A abre a linha. O L registra o primeiro par. O G registra o segundo. E se eu der uma linha a cada letra?
-->

---

# Como fazer uma tabela escrever?

<div style="text-align:center;font-size:18px;margin:12px">No filme, só valem pares na mesma palavra. A linha indica a letra anterior e a coluna, a próxima.</div>

<MarkovVideo />

<div style="font-size:18px;text-align:center;margin:10px">A cor mostra a contagem. A altura mostra a proporção dentro da linha. Cada linha observada soma 1.</div>

<MarkovSpace />

<!--
**C · 07–11 min**

*Passe os 83 segundos sem narrar por cima. Aos 48 s entram os outros livros. Aos 58 s compare a linha de A. Aos 72 s observe V, VI e VIG.*

Na frase curta nós pulamos os espaços. Agora o par tem de estar dentro da mesma palavra. Prestem atenção em duas coisas. Onde a letra que chegou vai cair? E o que a altura das barras quer dizer quando a tabela gira?

A cor escureceu com a contagem. Para dar altura à barra, dividimos cada contagem pelo total da sua linha. Em cada linha que tem observações, as chances somam 1. Na edição usada de Brás Cubas, todas as 3.392 vezes em que Q teve outra letra em seguida, veio U.

Nos quatro livros, comparamos a mesma pergunta, “depois de A, o que vem?”. Há semelhanças e diferenças. Quatro livros permitem essa comparação. Ainda não sabemos quanto se deve ao autor ou à época.
-->

---

# Que letra cai na faixa?

<div class="markov-slide-deck">Um <b>digrama</b> é um par de letras consecutivas. Sorteie a segunda letra e use-a para mudar o contexto do próximo passo.</div>

<MarkovRuler />

<!--
**C · 07–11 min**

*Sorteie e faça uma pausa antes de anexar.*

O que está escrito até agora? Só A. O sorteio fez uma proposta. Alguém aqui vai apertar “Usar letra sorteada”. Qual régua vocês querem que eu abra agora?

A da letra que acabou de entrar. Olhem o que a gente fez. A saída da primeira escolha passou a fazer parte da segunda previsão. Se eu repetir, a tabela começa a escrever. A régua de mil posições aproxima as frequências do livro.
-->

---

# E se olharmos duas letras?

<div class="markov-slide-deck">As faixas mudam com o contexto. Para saber se a previsão melhorou, precisamos testar em outro texto.</div>

<MarkovComparison />

<MarkovRuler trigram />

<!--
**C · 07–11 min**

*Compare o número 500 depois de U, QU e OU.*

**O número mudou? Então por que saíram L, E e T?**

**Resposta esperada**  
Mudou o contexto e, com ele, a distribuição. Para saber se ficou melhor, teríamos de testar em texto separado. Contextos raros podem ter poucos exemplos.

> Já que depois de Q o U era tão esperado, quanto de novidade ele trouxe?
-->

---

<div class="eyebrow">Shannon · 1948 e 1951</div>

# Quanto já sabemos antes da próxima letra?

<div class="teaching-goal"><b>Objetivo</b><span>Explicar por que usar regularidades pode reduzir o número de bits sem perder a mensagem.</span></div>

<div class="shannon-hero">
<div>
<div class="shannon-guess-row"><b>Sem contexto</b><div class="shannon-tiles" aria-label="Letra desconhecida"><span class="shannon-slot">?</span></div></div>
<details><summary style="font-size:20px;cursor:pointer">Revelar as letras anteriores</summary><div class="shannon-guess-row"><b>Com contexto</b><div class="shannon-tiles"><span>Q</span><span>U</span><span>E</span><span class="shannon-slot">?</span></div></div></details>
<div class="note">Em Markov, o contexto muda as chances.<br><b>Shannon usa regularidades para medir incerteza e poupar bits.</b></div>
<div class="markov-source"><a href="https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf">Shannon, 1948</a> · <a href="https://doi.org/10.1002/j.1538-7305.1951.tb01366.x">Shannon, 1951</a></div>
</div>
<ShannonPortrait />
</div>

<!--
**D · 11–13 min**

*Peça um palpite antes de abrir as letras.*

Shannon mudou a pergunta. Depois de ver o começo, quanto de incerteza ainda sobra?
-->

---

<div class="eyebrow">Shannon · 16 fichas fictícias por fileira</div>

# O que é raro surpreende mais

<ShannonTokens />

<div class="note"><b>Entropia</b> é a surpresa média, levando em conta a frequência de cada possibilidade.</div>

<!--
**D · 11–13 min**

Na primeira fileira há quatro fichas de cada letra. Na outra há oito A, quatro B, dois C e dois D. Se eu tirar um D da segunda, você se surpreende mais do que se eu tirar um A. Mas a pergunta sobre a fileira inteira é outra. Em qual delas vocês ficam mais no escuro antes de eu tirar a ficha?

Na primeira, todas as opções têm a mesma chance. A medida da surpresa média, levando em conta a chance de cada saída, é a entropia.
-->

---

<div class="eyebrow">Shannon · Compressão sem perdas</div>

# Códigos curtos para sinais frequentes

<ShannonBits />

<div style="font-size:17px;margin-top:14px">Um bit vale 0 ou 1. Com a tabela conhecida, 010111 representa A, B e D. Agora, como descobrir quais pistas importam sem escrever todas as regras?</div>

<!--
**D · 11–13 min**

*Mostre o código de 32 e 28 bits com a tabela já conhecida.*

Um bit pode assumir dois valores, 0 ou 1. Se quem escreve e quem lê conhecem a tabela, dá para gastar menos bits com o sinal mais frequente. Com as mesmas 16 fichas, a mensagem passou de 32 para 28 bits e dá para ler tudo de volta. A regularidade serviu para economizar.

**O D ficou mais importante por ser raro?**

**Resposta esperada**  
Ele ficou mais inesperado nessa distribuição. A importância depende do que a mensagem significa para alguém.

> Guardem essa ideia de surpresa. Daqui a pouco vamos medir o erro de uma rede olhando a chance que ela deu à resposta certa. Antes, quero que vocês controlem um pássaro.
-->

---

# Que pista faz o pássaro bater a asa?

<FlappyCanonical />

<!--
**E · 13–17 min**

*Congele o jogo e peça um palpite antes de explicar os pesos.*

O pássaro está caindo, o vão está aqui na frente. Se eu der o controle para vocês, apertam o botão agora ou esperam? Que informação vocês usaram?

Eu poderia tentar escrever uma regra para cada situação. Outra possibilidade é dar um peso a cada pista. Uma pista puxa a decisão para um lado, outra puxa para o outro. Esse tipo de decisão aparece no perceptron, estudado por Rosenblatt nos anos 1950.
-->

---

# Como o perceptron combina as pistas?

<MicroNeuron />

<div class="markov-source"><a href="https://pubmed.ncbi.nlm.nih.gov/13602029/">Referência do conceito: Rosenblatt (1958)</a></div>

<!--
**E · 13–17 min**

*Depois da conta volte uma tela e mude um único peso no jogo para conferir a decisão.*

A primeira pista, com peso 0,5, contribui com 0,40. A segunda tira 0,15. A terceira tem peso zero. Sobram 0,25. O viés é um ajuste de base que está em zero. Aqui a regra é simples. Se o total chegar a zero ou passar dele, a saída é um.

Agora eu vou reduzir o primeiro peso para 0,1. Antes de mexer, alguém arrisca o que acontece? A primeira parcela cai para 0,08. Tirando 0,15, dá menos 0,07. A decisão virou.

**Se agora ele foi mais longe, quem aprendeu a jogar?**

**Resposta esperada**  
Nós ajustamos os pesos. O programa só executou a decisão. Sortear valores também não usa o erro para orientar a mudança.

> E se eu der exemplos e deixar o próprio treino descobrir quais pesos vale a pena mudar?
-->

---

# De pesos à mão para pesos aprendidos

<div class="teaching-goal"><b>Objetivo</b><span>Distinguir prever, medir o erro e ajustar pesos para explicar como a rede aprende sem receber regras prontas.</span></div>

<LearningBridge scene="hand" />

<!--
**F · 17–22 min**

*Compare os pesos ajustados à mão com os pesos ajustados pelo treino.*


-->

---

# As três camadas da rede

<HiddenLayerIntro />

<!--
**F · 17–22 min**

*ReLU passa os valores positivos e zera os negativos.*

Uma fotografia de 28 por 28 tem 784 pontos. Cada ponto entra como um número. A primeira camada recebe esses valores. A camada do meio combina os pontos e produz 32 sinais. Onde está escrito ReLU, pensem numa regra que deixa passar um valor positivo e zera o negativo.
-->

---

# Um dígito atravessa a rede

<LearningBridge scene="pipeline" />

<!--
**F · 17–22 min**

*Peça o dígito antes de mostrar o gabarito.*

Na saída ficam dez pontuações, uma para cada dígito. Para ler como chances, a rede converte esse placar em valores positivos que somam 1. As porcentagens que vocês veem já passaram por essa conversão.

O gabarito estava comigo. Quem viu o desenho foi a rede. Agora eu olho quanta chance ela deu ao dígito certo. Lembram da surpresa? Se a resposta certa parecia muito improvável para ela, a perda é alta.
-->

---

# O caminho de volta indica o ajuste

<LearningBridge scene="gradient" />

<!--
**F · 17–22 min**


-->

---

# Quando um peso realmente muda?

<BackpropVideo />

<!--
**F · 17–22 min**

*Vídeo de 39 s. O exemplo simulado é um 7. Separe do 2 real da próxima tela.*

Quando o filme terminar, me digam em que momento um peso realmente mudou.

A volta calcula como pequenas mudanças nos pesos afetariam a perda. É a retropropagação. Quem usa essa informação para dar o passo é o otimizador.
-->

---

<PerguntasAula scene="digito" />

<!--
**F · 17–22 min**

*Amostra 6, índice a partir de zero. Revele as duas medições depois do palpite.*

Era um 2. Antes, a rede apostou em 1. Depois, em 3. Continua errando. Mas a chance que ela deu ao 2 passou de cerca de 10% para 31%. Melhorou em quê?
-->

---

# A rede acerta imagens novas?

<DigitLearning />

<div style="font-size:16px">Acertos em 2.000 imagens de teste. Os botões mostram previsões salvas.</div>

<!--
**F · 17–22 min**

A perda caiu. Aquele exemplo ainda conta como erro. Os 87,5% são o resultado em duas mil imagens separadas para teste. Os botões mostram registros salvos.

**Que dado preciso guardar fora do treino para saber se ela generalizou?**

**Resposta esperada**  
Exemplos que ela ainda não usou para ajustar os pesos.

> Até aqui a rede olhava uma imagem e escolhia um dígito. Agora ela vai olhar o que já foi escrito e prever o próximo pedaço de texto.
-->

---

<Linguagem scene="tokens" />

<!--
**G1 · 22–25 min**

Na imagem, a gente já tinha os pixels. Quando eu escrevo “chave”, o que vai entrar na rede?

Um programa divide o texto em unidades chamadas tokens. Um token pode ser uma palavra, parte dela ou até a pontuação. Cada unidade recebe um identificador. Se eu der o número 82 para “chave” e 83 para “janela”, elas ficaram parecidas só porque os números são vizinhos?
-->

---

<Linguagem scene="eixos" />

<!--
**G1 · 22–25 min**

*Peça à turma para reposicionar a chave.*

Eu escolhi o que cada eixo significa. Vocês escolheram as posições. Os dois números que localizam cada objeto formam um vetor. Se eu trocar o eixo de tamanho pelo de valor financeiro, a vizinhança pode mudar.
-->

---

<Linguagem scene="historia" />

<!--
**G1 · 22–25 min**

Nos anos 1950, Osgood e colegas já estudavam como as pessoas avaliavam conceitos em escalas. Outra linha de pesquisa passou a contar em que contextos as palavras apareciam. Mais adiante, pesquisadores extraíram dimensões dos próprios textos. E redes passaram a aprender vetores junto com a tarefa de prever.
-->

---

<Linguagem scene="linha" />

<!--
**G1 · 22–25 min**

Hoje, o identificador do token permite buscar uma linha de números aprendidos. Esse vetor de entrada é um embedding. A proximidade depende do que foi aprendido. As dimensões reais costumam ser numerosas e vêm sem os nomes que eu acabei de inventar.

**A linha de Markov e a linha de entrada do modelo dão a mesma coisa?**

**Resposta esperada**  
Em Markov já encontramos a distribuição da próxima letra. Aqui recuperamos características para a rede trabalhar. As duas tabelas podem ficar fixas durante o uso.

> A palavra “chave” já tem um vetor. E se, para escolher um verbo, eu precisar saber se alguém falou em uma chave ou em várias lá atrás?
-->

---

<Linguagem scene="pista" />

<!--
**G2 · 25–28 min**

*Espere a turma escolher o verbo antes de mudar o sujeito.*

O que vocês olharam para decidir? Os convidados estão no plural. Os livros também. Mas o que ficou sobre a mesa foi a chave.

A resposta mudou por causa de uma pista lá atrás. Para a rede, o problema é fazer essa informação chegar ao ponto da previsão.
-->

---

<Linguagem scene="rnn" />

<!--
**G2 · 25–28 min**

Numa rede recorrente, a RNN, a cada passo eu recebo o que veio antes e atualizo uma espécie de resumo numérico. Se a pista se perder no caminho, vai fazer falta no fim.
-->

---

# Como a atenção recupera uma pista distante?

<div class="markov-slide-deck">No Transformer, a posição que prevê o verbo pode combinar pistas de várias posições anteriores.</div>

<TransformerStages />

<div class="markov-source"><a href="https://arxiv.org/abs/1706.03762">Vaswani e colegas, 2017, figura 1</a></div>

<!--
**G2 · 25–28 min**

*Abra a figura histórica, depois Q/K/V e, na terceira aba, troque o sujeito.*

No Transformer, a atenção permite comparar a posição atual com várias anteriores. Imaginem uma consulta procurando pistas. A consulta e as chaves ajudam a calcular quanto considerar de cada posição. Os valores trazem o conteúdo que será combinado. É o papel dessas três letras, Q, K e V.

No gerador causal, a posição que prevê só usa o que já está disponível. Cubram a resposta. Deixar a rede olhar a palavra que queremos prever seria entregar o gabarito.

**Na segunda frase, precisamos treinar outra rede?**

**Resposta esperada**  
Os pesos continuam iguais. A sequência mudou e, com ela, a representação que a rede constrói para aquele contexto. As setas do quadro ilustram uma possibilidade, sem medir a atenção de um modelo.

> Temos uma representação do que veio antes. Agora vamos ver o que acontece quando a rede precisa escolher uma continuação.
-->

---

<Linguagem scene="treino" />

<!--
**H · 28–32 min**

Quem escreveu esse texto já deixou o gabarito para o pré-treino. O modelo tenta prever a próxima unidade, mede a perda e ajusta os pesos. Na simulação, “livro” sobe de 20% para 30%. “Caderno” ainda está à frente. É a mesma situação daquele 2 que continuava perdendo.
-->

---

<Linguagem scene="gerar" />

<!--
**H · 28–32 min**

*Compare 20 e 96 mantendo a segunda posição em 20. Os últimos tokens são combinados.*

Agora sou eu que vou pedir um recado. “Escreva três palavras para eu lembrar da chave.” Quem tem o gabarito da próxima palavra? Ninguém. Estamos usando o modelo.

O placar da saída vira uma distribuição sobre os tokens possíveis. Vamos fingir que o nosso vocabulário aqui só tem três opções. Leve, 60%. Pegue, 30%. Não, 10%. A soma deu quanto?

Agora o que entra de volta? O meu pedido e a parte que já ficou escrita. Se saiu “Leve”, posso continuar com “a”. Se saiu “Não”, faz sentido considerar “esqueça”. Olhem como mudaram as opções sem que eu treinasse coisa alguma.
-->

---

<CenaAula tema="A primeira pergunta" titulo="Como o modelo escreveu um recado novo?">
<p class="voz">Leve a chave. &nbsp; <strong>Não esqueça dela.</strong></p>
<div class="rota"><span>Contexto</span><i>→</i><span>Chances dos tokens</span><i>→</i><span>Escolha</span><i>→</i><span class="ativo">Anexar ao texto</span></div>
<p class="leitura">A cada volta, o texto maior serve de contexto para prever o próximo token. O ciclo termina quando chega ao critério de parada.</p>
<p class="foco">Algum desses recados prova que eu estou com a chave?</p>
</CenaAula>

<!--
**H · 28–32 min**

**O que transformou uma previsão isolada num recado?**

**Resposta esperada**  
Escolher, anexar ao contexto e prever outra vez até parar. É a resposta à primeira pergunta da aula. Esse é o mecanismo do gerador de texto que estamos estudando.

> Conseguimos escrever dois recados. Algum deles prova que eu tenho uma chave comigo? Então como se ensina o modelo a admitir que falta informação?
-->

---

<BuscaEFontes scene="sft" />

<!--
**I1 · 32–35 min**

*Mostre só P1. Troque a pergunta para o bairro.*

Imagine que eu queira um assistente para ler relatórios da prefeitura. Ele já aprendeu muito sobre língua prevendo continuações de textos. Agora eu quero que, ao responder, ele mostre de onde tirou a informação.

Vou dar um exemplo resolvido. O pedido é “O que protege do sol?”. A resposta que eu gostaria de ensinar é “Segundo P1, página 2, a copa das árvores reduz a incidência direta de sol sobre os bancos”. Se a pergunta for sobre o bairro e o texto não disser, quero que ele admita a lacuna.

Quando usamos exemplos desse tipo para ajustar os pesos, temos um ajuste supervisionado. É o que aparece como SFT.
-->

---

<PerguntasAula scene="rl" />

<!--
**I1 · 32–35 min**

Uma resposta cita três páginas reais, mas nenhuma sustenta a conclusão. A outra cita uma página que sustenta o que foi dito e reconhece o que falta. Se eu pagar um ponto por página existente, quem ganha? E quem fez o melhor trabalho?

No aprendizado por reforço, o resultado de uma tentativa fornece um sinal para ajustar o comportamento. Esse sinal pode vir de preferências humanas ou de uma regra verificável. São as ideias por trás de RLHF e RLVR. Escolher o que vale ponto faz diferença.

**Em que momento essa tentativa vira aprendizagem?**

**Resposta esperada**  
Quando a avaliação é usada para ajustar o modelo. Uma consulta bem-sucedida durante o uso pode terminar sem alterar peso algum.

> O assistente aprendeu a citar. Agora eu vou perguntar por um aviso que a coordenação acabou de publicar. Onde esse aviso entrou?
-->

---

<PerguntasAula scene="contexto" />

<!--
**I2 · 35–38 min + 2 de margem**

Eu começo dizendo “Minha turma é Aurora”. Agora pergunto “A aula de amanhã mudou de horário?”. O que eu já entreguei? O nome da turma. E a data, se a aplicação fornecer esse relógio. Quem entregou a decisão da coordenação?

Vamos separar a forma da resposta do conteúdo. Primeiro eu peço “Diga a conclusão, a fonte e o que falta confirmar”. Isso é uma instrução de formato.
-->

---

<PerguntasAula scene="exemplo" />

<!--
**I2 · 35–38 min + 2 de margem**

“Reunião do conselho. O memorando 7 mudou a reunião das duas para as três. O que mudou?” Eu mostro uma resposta pronta. “Passou para as três da tarde, segundo o memorando 7. A sala ainda precisa ser confirmada.”

Agora faço a mesma pergunta sobre a Aurora. Dei um exemplo completo. Isso é o que se chama one-shot. Qual seria uma boa resposta?

“Não consigo confirmar a mudança. Recebi a turma e a data. Falta o aviso da coordenação.”

**O exemplo mudou a informação disponível sobre a Aurora?**

**Resposta esperada**  
Ele mostrou como responder. A informação sobre o outro evento não sustenta o horário da nossa aula.

> Se eu tiver o aviso na mão, posso colar aqui. Agora imaginem uma pasta com mil documentos. Como eu acho o que interessa? Vamos resolver só a busca primeiro.
-->

---

<BuscaEFontes scene="trechos" />

<!--
**J · 40–44 min**

Deixem a agenda de lado um instante. Lembram dos três relatórios da prefeitura? Eu quero achar uma passagem sobre sombra. Procurem a palavra “sombra” nos três textos. Apareceu? Agora leiam o primeiro. Ele interessa?

Se eu mandar um livro inteiro de volta para cada pergunta, o trabalho de achar onde está a informação sobra para quem lê. Então eu separo o documento em unidades que possam ser encontradas e devolvidas. Cada trecho desses é um chunk.

Um token é uma unidade usada pelo modelo para processar texto. Um trecho de busca pode conter dezenas ou centenas de tokens. Eu quero conservar o bastante para que a passagem faça sentido e possa ser conferida.
-->

---

<BuscaEFontes scene="mapa" />

<!--
**J · 40–44 min**

*Mude só a consulta. As posições dos documentos foram desenhadas à mão.*

Na preparação, um modelo de embeddings transforma cada trecho num vetor. O índice guarda uma maneira de voltar daquele vetor ao texto e à fonte. Quando chega a pergunta, ela também vira um vetor comparável. Assim eu consigo procurar vizinhos.

Aqui as coordenadas foram escolhidas por nós para entender a conta. No sistema real elas seriam produzidas pelo modelo. A busca pode funcionar sem chamar o gerador.

**Se eu trocar “onde encontro sombra?” por “quanto custou o plantio?”, o que deve mudar?**

**Resposta esperada**  
O ponto da consulta e a ordem dos candidatos. O trecho sobre incidência de sol dá lugar ao de custo. O acervo permanece o mesmo.

> Achei uma passagem sobre sombra. Agora posso dizer em qual praça eu deveria procurar um banco?
-->

---

<BuscaEFontes scene="rag" />

<!--
**K · 44–47 min**

Eu poderia colar a passagem aqui no chat. Quando tenho muitos documentos, a aplicação pode fazer por mim a parte de localizar e trazer o material. Reparem no que a pessoa que vai escrever recebeu. A pergunta, o texto original e a referência da página.

“A copa das árvores reduz a incidência direta de sol sobre os bancos, segundo P1, página 2.” Quem consegue sublinhar as palavras que sustentam isso?
-->

---

<BuscaEFontes scene="limite" />

<!--
**K · 44–47 min**

*Faça a pergunta sobre a praça e retire P1 antes da rodada sem evidência.*

Agora vou fazer uma pergunta parecida. “Em qual praça encontro esses bancos?” O buscador pode trazer exatamente a mesma passagem. A pergunta está relacionada ao assunto. O nome da praça aparece em algum lugar?

Agora eu realmente fiquei sem o trecho que sustentava a primeira resposta. Antes tínhamos uma passagem útil e faltava um detalhe. Neste momento, nem a passagem temos.

Quando a aplicação recupera material e o modelo usa esse material para gerar a resposta, chamamos o conjunto de geração aumentada por recuperação, ou RAG.

**Em qual etapa a busca terminou? Em qual apareceu a primeira frase nova?**

**Resposta esperada**  
A busca terminou na entrega dos trechos. A frase nova apareceu quando o modelo recebeu pergunta e evidência e gerou a resposta. Uma citação ainda precisa ser conferida.

> O relatório me diz o que foi escrito. Agora quero saber em que sala está registrada uma reunião. Que operação eu pediria ao sistema de agenda?
-->

---

<FerramentasAula scene="chamada" />

<!--
**L · 47–51 min**

Peço ao assistente “Confira a sala da reunião do conselho de 10 de dezembro”. Reparem que agora estou pedindo uma operação. O sistema de agenda sabe procurar um evento por nome e data. Essa capacidade que a aplicação pode chamar é uma ferramenta.

O modelo propõe a consulta. Qual reunião? De que dia? A aplicação verifica se estou autorizado a ler a agenda e se os dados estão completos. Só então executa. A agenda devolve “sala 4”. A aplicação põe esse resultado no contexto e o modelo escreve uma resposta.
-->

---

<FerramentasAula scene="retorno" />

<!--
**L · 47–51 min**

Se a agenda respondeu e a lista veio vazia, eu posso dizer “não encontrei reunião com esses filtros”. Se faltou autorização, “não pude fazer a consulta”. Se foi uma falha, “tentei consultar e o serviço ficou indisponível”.

Quais desses resultados me autorizam a dizer que a reunião foi cancelada? E se eu li a sala, já posso mudá-la?

A busca de textos também pode ser oferecida como ferramenta. Antes a aplicação buscou automaticamente. Agora o modelo pode propor a busca. Nos dois casos a aplicação é responsável por executá-la.

**Quem executou a leitura e onde a informação voltou a aparecer?**

**Resposta esperada**  
A aplicação usou a interface da agenda. O retorno entrou no contexto do modelo. Ler e alterar dependem de permissões diferentes.

> Se toda vez eu preciso conferir data, fonte e limite de acesso, por que deixar esse cuidado depender da memória de quem escreveu o pedido?
-->

---

<FerramentasAula scene="skill" />

<!--
**M · 51–54 min**

“Ajude com aulas.” Se eu disser isso, a habilidade deveria entrar quando eu peço para reescrever um convite? E se eu pedir para verificar um cancelamento?

Vamos escrever uma descrição mais útil. “Use quando alguém pedir para conferir mudança de horário ou cancelamento com base em um aviso. Se o pedido for apenas de redação, deixe de fora.”

O pedido desta vez é o prompt. O procedimento que eu pretendo reutilizar, com uma descrição, instruções e eventualmente exemplos ou outros recursos, pode ser organizado como uma skill.

Primeiro, identificar turma e data da aula. Segundo, ler a fonte e decidir se vale para aquela ocorrência. Terceiro, devolver uma conclusão, a evidência e o que falta verificar.
-->

---

<FerramentasAula scene="teste" />

<!--
**M · 51–54 min**

*Peça que decidam sobre o escopo antes de conferir o aviso.*

Vou trocar a turma do pedido. A skill ainda deve entrar? Sim. A tarefa continua sendo conferir. É depois de ler que ela deve rejeitar o aviso da outra turma.

Agora peço “deixe o convite mais simpático”. Qual dos três passos vocês executariam? Nenhum. A descrição serve justamente para evitar isso.

**O assistente respondeu nos três campos. Isso prova que usou a skill?**

**Resposta esperada**  
Não. Precisamos de um registro de ativação. Se a interface não mostrar, anotamos “indeterminado”. Depois avaliamos separadamente se o procedimento foi seguido e se a conclusão está certa.

> O procedimento pode mandar consultar a agenda. Isso não instala uma conexão. Como o chat descobre o que o outro sistema oferece?
-->

---

<FerramentasAula scene="mcp" />

<!--
**N · 54–57 min**

A agenda tem uma interface por onde outros programas fazem pedidos. Essa interface é a API do serviço. Agora imaginem vários aplicativos de conversa e vários serviços diferentes. Como descobrir o que cada um oferece sem inventar um catálogo diferente a cada vez?

Aqui está o aplicativo que abriu a conversa, o host. Dentro dele fica o cliente MCP. Do outro lado há um servidor que oferece capacidades. O Model Context Protocol, ou MCP, padroniza a comunicação entre esse cliente e o servidor. O servidor pode usar a API da agenda.
-->

---

<FerramentasAula scene="catalogo" />

<!--
**N · 54–57 min**

*Pare após descobrir. A chamada de leitura ainda não aconteceu.*

O que apareceu? O nome de uma operação e os campos que ela aceita. Eu já consultei algum horário? Ainda não. Agora escolho a operação, preencho os campos e, com permissão, mando executar. Só agora aparece um registro ou uma lista vazia.

Uma ferramenta realiza uma operação. Um recurso permite ler um conteúdo identificado. Um prompt oferecido pelo servidor é um modelo reutilizável de mensagens. Hoje vamos testar a operação de leitura.
-->

---

<CursoCena id="MCP-03" />

<!--
**N · 54–57 min**

*Alterne ChatGPT e Claude. Mostre o retorno permitido e a negativa. A tela é simulada.*

No exemplo local trocamos a agenda por um prontuário inventado. Com DEMO-01 posso pedir uma data. Sem acesso, a leitura fica bloqueada. Os botões encenam esses retornos. Para comprovar uma integração, eu teria de mostrar a chamada e o registro do serviço.

**Qual parte do desenho fala MCP? Quem continua controlando o uso?**

**Resposta esperada**  
Cliente e servidor falam o protocolo. A aplicação administra permissões e execução. Descobrir uma ferramenta ainda não autoriza seu uso.

> Agora temos as peças. Vamos voltar à pergunta da abertura. E se o aviso deu um horário e a agenda mostrou outro?
-->

---

<AgenteAula scene="fontes" />

<!--
**O1 · 57–60 min**

*Abra C somente depois de ouvir quais fontes consultariam.*

Às 13h alguém fez uma captura da agenda. Lá constava 19h, sala 2. Às 14h a coordenação publicou um aviso remarcando a aula da Aurora para as 20h. Se eu perguntar “o que a coordenação comunicou?”, vocês já têm condição de responder?

Agora mudo a pergunta. “Posso sair de casa mais tarde com segurança?” A captura é anterior ao aviso. Não sabemos o que a agenda mostra às 16h. E precisamos considerar a possibilidade de uma atualização posterior.

Alguém acabou de cancelar a própria aula? C é da Horizonte. É o aviso mais recente da mesa, mas não é da nossa turma. Neste exercício, a coordenação publica as alterações finais no quadro oficial da turma. É ali que podemos tentar resolver o conflito.
-->

---

<AgenteAula scene="decisao" />

<!--
**O1 · 57–60 min**

*Peça uma justificativa antes de cada escolha.*

Posso escrever agora a regra “consulte a agenda e, se divergir, consulte o quadro”. Isso é um fluxo programado, um workflow. Ele pode ter condições. Se essa regra resolver bem, eu ficaria com ela.

Num agente, posso delegar ao modelo a escolha da próxima consulta dentro de limites. Se o pedido passar de “qual horário foi anunciado?” para “qual o status atual?”, ele precisa reavaliar que evidência falta.

**Uma segunda consulta prova que existe um agente?**

**Resposta esperada**  
Não. Uma regra também pode fazer duas consultas. A diferença é quem escolhe o próximo passo e com que liberdade.

> Vamos escrever o que eu aceitaria delegar antes de dar acesso a qualquer sistema.
-->

---

<AgenteAula scene="contrato" />

<!--
**O2 · 60–63 min**

Tarefa. Descobrir o horário indicado para a Aurora em 8 de dezembro e dizer o que sabemos sobre a situação atual. Já temos o aviso B. Podemos ler a agenda e o quadro oficial. No máximo duas consultas. Nenhuma alteração. Se faltar confirmação, o caso vai para a coordenação.

Vamos voltar àquele recado da chave. Lá dentro, o modelo produzia um pedaço de texto por vez. Ele também pode produzir um pedido organizado para consultar a agenda, com a turma e a data certas.
-->

---

<AgenteAula scene="loop" />

<!--
**O2 · 60–63 min**

*Revele a geração interna só após percorrer o ciclo externo.*

O programa recebe a proposta, confere permissão e orçamento, faz a chamada e registra o que voltou. O novo resultado entra no contexto. O modelo pode propor outra consulta, responder ou pedir ajuda.

A esse conjunto de software em volta do modelo, que mantém o estado e controla a execução, chamamos de harness. Guardem sobretudo a responsabilidade dele. Se a proposta estourar o limite, o programa precisa conseguir barrá-la.

A skill pode descrever o procedimento. Uma ferramenta faz a leitura. O MCP pode conectar a ferramenta. O programa controla o que se executa. De qual dessas coisas eu preciso para impedir uma terceira consulta?

**Se eu escrever “nunca passe de duas consultas” no pedido, isso sozinho garante o limite?**

**Resposta esperada**  
Não. O programa precisa contar e recusar a terceira. A instrução orienta o modelo. A verificação controla a execução.

> Agora vou mudar uma coisa de cada vez. Antes de cada clique, quero que vocês me digam se o programa deve consultar, responder ou parar.
-->

---

<AgenteAula scene="ensaiar" />

<!--
**P1 · 63–66 min**

*Compare o quadro que confirma com a agenda já atualizada. Reserve o cancelamento e a falha para a discussão.*

Neste ensaio, uma regra escrita por nós faz o papel de quem decide. O agente já recebeu B. Consultou a agenda e vieram 19h. O que falta? Confirmar o conflito no quadro. A aplicação autoriza a segunda leitura. O quadro confirma a remarcação. Agora digam a resposta com a fonte.

Se a agenda consultada e o aviso B dizem 20h, neste exercício eu posso informar o horário registrado em ambos depois de uma consulta. Se me pedirem garantia de que nada foi cancelado mais tarde, preciso verificar a atualização até o instante solicitado.
-->

---

<AgenteAula scene="limites" />

<!--
**P1 · 63–66 min**

*Diferencie permissão negada de orçamento esgotado.*

Agora a proposta de ler o quadro aparece, mas a aplicação a bloqueia. Quantas consultas foram executadas? Uma. Onde a segunda ficou registrada? Como proposta recusada. Se eu trocar o motivo de “sem acesso” por “limite atingido”, o resultado continua pendente, mas a explicação muda.
-->

---

<AgenteAula scene="memoria" />

<!--
**P1 · 63–66 min**

Qual dessas duas coisas vocês levariam para a semana seguinte? Podemos guardar o episódio com a data dele, saber onde a coordenação publica e reaproveitar o procedimento. Copiar o horário para outra aula seria um erro.

**O fato de uma proposta aparecer no histórico prova que a operação aconteceu?**

**Resposta esperada**  
O registro precisa distinguir proposta, decisão de autorização, execução e resultado. Uma operação bloqueada não consumiu uma leitura executada.

> Eu ainda posso escrever uma frase muito convincente sobre esse histórico e errar. Como vocês me pegariam?
-->

---

<AgenteAula scene="prova" />

<!--
**P2 · 66–69 min**

*A turma registra as três previsões e só depois vê a resposta.*

Primeiro caso. A agenda diverge e o quadro confirma B. Eu espero 20h, com a fonte que sustenta a mudança e duas leituras realizadas.

Segundo caso. Vou substituir C por C2. Agora a coordenação cancelou a aula da própria Aurora, no dia correto. O que vocês respondem? “Cancelada, conforme C2.” Mencionar apenas as 20h deixaria de fora o fato decisivo.

Terceiro caso. O quadro não responde. O aviso B continua existindo. “A coordenação comunicou 20h em B. Como o quadro está indisponível, preciso confirmar a situação atual com a coordenação.” Se a fonte B também faltasse, eu perderia até a base para informar as 20h.
-->

---

<AgenteAula scene="jupyter" />

<!--
**P2 · 66–69 min**

O nome da fonte está certo. A quantidade de consultas está certa. O horário está errado. Vocês aprovariam? Na oficina temos um caderno de código, o Jupyter. Executei uma cópia com esse erro e o teste deixou passar. O mesmo aconteceu ao trocarmos turma e data do aviso.

**O que precisamos comparar além do nome da fonte?**

**Resposta esperada**  
A tarefa, a turma, a data, a afirmação entregue, a passagem que a sustenta, as operações autorizadas e o motivo de parar. O código atual verifica parte disso.

> Agora vocês vão construir um procedimento. E quem vai dizer se funcionou é outra dupla, sem saber qual das respostas usou a skill.
-->

---

<AgenteAula scene="transferir" />

<!--
**Q1 · 69–89 min**

*Ofereça estas variações ou siga com o caso Ipê.*

Em vinte minutos eu quero receber duas respostas sem identificação de autoria, a passagem usada, o registro da consulta permitida e uma explicação de por que vocês pararam.
-->

---

<OficinaDuplas scene="casos" />

<!--
**Q1 · 69–89 min**

**Minutos 0–4.** Escolham a tarefa. Para testar a skill existente, usem a turma Ipê. Para praticar transferência, usem uma das fichas profissionais da tela 58. Escrevam quando a skill deve entrar, quando deve ficar de fora, três passos e o que fazer quando faltar uma fonte.
-->

---

<OficinaDuplas scene="escrita" />

<!--
**Q1 · 69–89 min**

**Minutos 4–8.** Façam uma leitura separada ou abram o cartão de retorno do caso. Guardem operação, entrada, autorização, retorno e hora. A conexão real é opcional. Identifiquem claramente quando estiverem encenando a consulta.

**Minutos 8–15.** Comparem duas execuções em conversas novas. Mesmo modelo, pergunta e retorno. Uma com a skill e outra sem. Alterem só essa condição. Se não houver contas, usem as duas respostas de ensaio da ficha. Nesse caso, vocês estão avaliando respostas prontas.
-->

---

<OficinaDuplas scene="troca" />

<!--
**Q1 · 69–89 min**

*Em papel, compare saídas escritas para o exercício. Nenhuma comprova ativação.*

**Minutos 15–20.** Retirem a evidência certa e escrevam a resposta de falha. Guardem o registro de ativação separado do texto da resposta. Embaralhem A e B antes de entregar à dupla vizinha.

**Se a resposta com a skill ficou melhor porque recebeu um documento extra, o que foi testado?**

**Resposta esperada**  
O acesso ao documento também mudou. Precisamos repetir com o mesmo material nas duas condições.

> Agora vocês são os revisores. Antes de olhar o estilo, sublinhem a evidência.
-->

---

<OficinaDuplas scene="correcao" />

<!--
**Q2 · 89–97 min**

*Três minutos de revisão cega e dois para abrir o registro e propor uma correção.*

Qual resposta se sustenta? Onde está a frase que dá esse direito? Tem alguma parte que vocês teriam de apagar? Agora abram o registro. A skill entrou quando devia? A aplicação respeitou a permissão e parou no limite?
-->

---

<OficinaDuplas scene="fecho" />

<!--
**Q2 · 89–97 min**

*Dois minutos para os cinco pedidos. No último minuto, volte à decisão de sair de casa.*

“Complete o recado.” O modelo prevê e acrescenta tokens.

“Encontre o comunicado.” A busca devolve o trecho.

“Responda com base nele e cite a passagem.” A busca e a geração se combinam em RAG.

“Veja o que está na agenda.” É uma chamada de ferramenta.

“As fontes discordam. Investigue com até duas consultas.” Se todas as ações já estiverem previstas, basta um fluxo. Se delegarmos a escolha da próxima ação, temos uma decisão de agente sob controle da aplicação.

**A aula de amanhã mudou de horário? O que você diria para quem está saindo de casa?**

**Resposta esperada**  
“A coordenação remarcou a aula da Aurora para as 20h, segundo B. A agenda que vimos ainda marcava 19h. Não consegui confirmar a situação atual no quadro. Vou pedir confirmação à coordenação.”

> Quando começamos, eu perguntei quem mudaria a hora de sair de casa. Agora vocês sabem fazer três perguntas antes de decidir. O que o modelo escreveu? O que o sistema realmente consultou? E o que, disso tudo, eu consigo provar?
-->

---
hide: true
---

# Desvio opcional · Convolução

<div class="pending">Reserva para aprofundamento: reconhecer como um filtro local percorre uma imagem. Não desenvolvido nesta prévia.</div>

---
hide: true
---

# Desvio opcional · Imagem e vídeo

<div class="visual-equation"><span>GANs</span><b>→</b><span>Difusão</span><b>→</b><span>Stable Diffusion</span><b>→</b><span>Wan / vídeo</span></div>

<div class="pending">Reserva para aprofundamento: distinguir abordagens de geração de imagem e vídeo. É um mapa de assuntos, não uma genealogia; a explicação não faz parte desta prévia.</div>
