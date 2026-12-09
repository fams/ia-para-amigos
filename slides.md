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

---

<OpeningVignette :scene="2" />

---

<OpeningVignette :scene="3" />

---

<OpeningVignette :scene="4" />

---

<div class="eyebrow markov-eyebrow">1902 → 1906 · A pergunta</div>

# Os resultados precisam ser independentes?

<div class="teaching-goal"><b>Objetivo</b><span>Comparar chances com um ou dois antecedentes para ver como o contexto melhora uma previsão simples.</span></div>

<CourseVisuals mode="markov" />

<div class="markov-timeline">
  <div><span>1902 · NEKRASOV</span><b>Independência era necessária?</b><p>Nekrasov defendia que, para a lei dos grandes números funcionar, os resultados precisavam ser independentes.</p></div>
  <div><span>1906 · MARKOV</span><b>Não para toda sequência.</b><p>Markov mostrou que, em certas sequências dependentes, as médias também podem se estabilizar.</p></div>
</div>

<div class="note">Dependência não impede regularidade. Em seguida, Markov procurou um exemplo na literatura.</div>

<div class="markov-source"><a href="https://doi.org/10.1016/j.laa.2003.12.041">Fonte histórica: Basharin, Langville e Naumov (2004)</a></div>

<!-- Por independentes, entenda que saber um resultado não altera as chances do outro. Num jogo de moedas ideal isso pode ser razoável; numa sequência de letras, é uma questão empírica. Não diga que dependência garante a lei dos grandes números. -->

<!-- Checagem rápida: Mostre o número sorteado e peça a faixa, a letra resultante e o antecedente usado. -->

---

<div class="eyebrow markov-eyebrow">1913 · O experimento com Pushkin</div>

# A próxima letra depende da anterior?

Em *Evguêni Oniéguin*, Markov marcou **20.000 letras** como vogais ou consoantes.

<div class="markov-history-chart">
  <div class="markov-key"><span>■ Vogal</span><span>■ Consoante</span></div>
  <div class="markov-history-row"><b>Depois de vogal</b><div class="markov-history-track" role="img" aria-label="Depois de vogal, cerca de 12,8% de vogais"><i style="width:12.8%"></i><em style="width:87.2%"></em></div></div>
  <div class="markov-history-row"><b>Depois de consoante</b><div class="markov-history-track" role="img" aria-label="Depois de consoante, cerca de 66,3% de vogais"><i style="width:66.3%"></i><em style="width:33.7%"></em></div></div>
</div>

<div class="note">A letra anterior muda bastante as chances. Vamos repetir a ideia com o texto integral de <i>Memórias Póstumas de Brás Cubas</i>.</div>

<div class="markov-source"><a href="https://doi.org/10.1017/S0269889706001074">Fonte: Markov (1913), tradução do texto original</a></div>

<!-- Nota de apresentação: cerca de 12,8% de vogais depois de uma vogal, contra 66,3% depois de uma consoante. Duas barras de igual largura, cada uma com o próprio denominador. A contagem histórica é no trecho russo; a demonstração seguinte usa pares e trincas de letras internas a palavras de Memórias Póstumas de Brás Cubas. Os recortes não são diretamente comparáveis. -->

---

# Veja as consoantes e vogais, letra por letra

<div class="markov-slide-deck">Abertura do capítulo I de <i>Memórias Póstumas de Brás Cubas</i> (1881). Leia sem espaços e conte o que vem depois de cada letra.</div>

<CourseVisuals mode="machado" />

<MarkovLetterEvolution />

<!--
**Mostre a contagem crescendo.** «Algum tempo hesitei» são as três primeiras palavras do capítulo I, na própria transcrição da edição de 1881. Marque V (vogal) ou C (consoante). Ignore espaços e acentos, unindo as letras numa sequência só. A primeira letra não forma um par. A → L é V → C, L → G é C → C e G → U é C → V.

**Ao final:** 17 letras formam 16 pares: depois de vogal, 1 vogal e 6 consoantes; depois de consoante, 6 vogais e 3 consoantes. Este trecho curto é uma demonstração, não a estatística do romance. Aqui cruzamos as fronteiras entre palavras ao ignorar espaços; as réguas do livro contam só dentro das palavras. Já a variante de 27 símbolos mantém o próprio espaço como símbolo, sem saltar sobre ele.
-->

---

# Como o texto vira uma distribuição

<MarkovVideo />

<MarkovSpace />

<!--
**Aponte o que muda.** No início, nenhuma transição foi registrada. Em câmera lenta, observe qual par entra e em que linha a barra é atualizada. A rajada acelera a demonstração e salta para o resultado do livro. No quadro tridimensional, destaque Q → U: 3.392 de 3.392 no livro e na edição usada, não em todo o português. No painel junto ao vídeo, compare a fila do espaço: A–Z mais um espaço simples entre palavras, sem símbolo de início ou fim. Zero contagens significa que a probabilidade ainda não está definida. Pause antes do sorteio se quiser pedir à turma um número para testar no próximo slide.
-->

---

# Que letra cai na faixa?

<div class="markov-slide-deck">No modelo de digrama, só a letra anterior determina a distribuição da próxima. A régua de 1.000 posições é uma aproximação.</div>

<MarkovRuler />

<MarkovWordLengths />

<!-- Peça um inteiro de 1 a 1.000. Mostre as faixas antes de aplicar. Começando em A, 500 cai no intervalo 452–573 e sorteia O. Use 500, 854, 147 e 868 para reproduzir AOTAS, sempre avançando a letra de contexto. A régua de 1.000 aproxima a distribuição; quantidades muito pequenas podem não receber posições. No painel de comprimentos, sorteie primeiro o tamanho e só depois as letras: nenhuma das cinco sequências é escolhida pronta. -->

---

# E se olharmos duas letras?

<div class="markov-slide-deck">Mais contexto pode ajudar, mas pares raros têm poucos exemplos. Esses modelos contam letras, sem usar o significado.</div>

<MarkovComparison />

<MarkovRuler trigram />

<!-- Compare U, QU e OU usando o número 500. Os três usam Memórias Póstumas de Brás Cubas com a mesma normalização, sem acentos e apenas dentro das palavras. Mostre que os resultados das amostras ilustram uma possibilidade, não avaliam a qualidade. Não há palpite para um contexto sem observações. -->

---

<div class="eyebrow">Shannon · 1948 e 1951</div>

# Quanto já sabemos antes da próxima letra?

<div class="teaching-goal"><b>Objetivo</b><span>Explicar por que usar regularidades pode reduzir o número de bits sem perder a mensagem.</span></div>

<div class="shannon-hero">
<div>
<div class="shannon-guess-row"><b>Sem contexto</b><div class="shannon-tiles" aria-label="Letra desconhecida"><span class="shannon-slot">?</span></div></div>
<div class="shannon-guess-row"><b>Com contexto</b><div class="shannon-tiles" aria-label="Q, U, E, letra desconhecida"><span>Q</span><span>U</span><span>E</span><span class="shannon-slot">?</span></div></div>
<div class="note">Em Markov, o contexto muda as chances.<br><b>Shannon usa regularidades para medir incerteza e poupar bits.</b></div>
<div class="markov-source"><a href="https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf">Shannon, 1948</a> · <a href="https://doi.org/10.1002/j.1538-7305.1951.tb01366.x">Shannon, 1951</a></div>
</div>
<ShannonPortrait />
</div>

<!--
**1 min | Comece pela turma.** Peça uma letra sem dar contexto; depois aponte as fichas Q, U, E e «?» e recolha dois ou três palpites. M de QUEM, R de QUER e D de QUEDA são possíveis. O objetivo não é acertar a letra que o professor pensou; é notar que o contexto muda o conjunto de palpites plausíveis. Exemplo em português criado para a aula, não um resultado do artigo nem uma medição de Memórias Póstumas de Brás Cubas.

**História em uma frase.** Mostre o retrato, sem atribuir uma data à fotografia. Em 1948, nos Bell Labs, Shannon formalizou a informação e ilustrou regularidades do inglês com aproximações por letras, digramas e trigramas. Em 1951, usou palpites humanos da próxima letra, dado o texto anterior, para estimar a entropia do inglês impresso.

**Transição:** «Se eu já espero certas letras, todas carregam a mesma surpresa quando aparecem?»
-->

<!-- Checagem rápida: No exemplo A mais frequente, peça para apontar em qual das duas codificações ele gasta menos bits. -->

---

<div class="eyebrow">Shannon · Surpresa e entropia</div>

# O que é raro surpreende mais

<ShannonTokens />

<div class="note"><b>Entropia</b> é a surpresa média, levando em conta a frequência de cada possibilidade.</div>

<!--
**1 min | Conte as fichas.** Cada quadrado representa um sinal; cada linha tem 16 fichas. As quatro cores ajudam a acompanhar os mesmos sinais no próximo slide. Em cima, nenhum favorito. Embaixo, A aparece em metade das vezes e D em apenas duas de 16. Se o próximo for D, a surpresa é maior do que se for A. Mas A pesa mais na média. As frequências são inventadas para a aula.

**Cuidado:** informação aqui não quer dizer importância, significado ou verdade. Entropia caracteriza a distribuição que estamos usando. Se perguntarem pelos números, a distribuição de cima tem 2 bits de entropia por sinal; a de baixo, 1,75. Não precisa mostrar logaritmos.

**Transição:** «Dá para transformar essa diferença em economia de bits?»
-->

---

<div class="eyebrow">Shannon · Compressão sem perdas</div>

# Códigos curtos para sinais frequentes

<ShannonBits />

<!--
**2 min | Primeiro, peça um palpite.** A encurtou de dois bits para um. C e D ficaram mais caros. A economia em A compensa? Clique para revelar: código fixo 16 × 2 = 32 bits; variável 8 × 1 + 4 × 2 + 2 × 3 + 2 × 3 = 28 bits. Aponte as quatro células vazias: as duas tiras têm a mesma escala e cada célula é um bit. As cores atribuem os bits ao sinal que os originou, não indicam zero ou um. A economia é de 4 bits (12,5%), sem contar o custo de comunicar a tabela. Neste exemplo, a tabela é conhecida pelos dois lados.

**Mostre que volta ao original.** Escreva 010111 e leia da esquerda para a direita: 0 | 10 | 111 dá A, B, D. As barras são só para explicar; não foram transmitidas. Nenhum código é começo de outro, então a separação não depende de adivinhar. O quadro é um exemplo didático de código sem prefixos, não um algoritmo atribuído a Shannon.

**Feche o elo com Markov.** Aqui usamos uma tabela única, sem olhar para trás. Um compressor que use contexto pode usar chances diferentes dependendo das letras anteriores. Para valer a pena, o modelo precisa funcionar em texto novo e a economia tem de superar os custos extras. Não diga que toda mensagem encurta ou que prever texto é o mesmo que compreender.

**Passagem para o próximo bloco:** «Até aqui, nós contamos regularidades ou escrevemos o código à mão. Como fazer uma máquina aprender a dar peso às pistas?»
-->

---

<div class="eyebrow">02 · Aprender padrões</div>

# Regras escritas ou padrões aprendidos?

<div class="teaching-goal"><b>Objetivo</b><span>Prever como um peso muda a ação do pássaro para ver o que os pesos controlam.</span></div>

<div class="cards two">
<div><b>IA simbólica</b><p>Representações explícitas e regras de manipulação.</p></div>
<div><b>IA neural</b><p>Parâmetros ajustados a partir de exemplos e objetivos.</p></div>
</div>

<div class="note">Um único desvio: linguagem, Chomsky e Skinner. Comparar perguntas e limites sem tratar o sucesso de LLMs como refutação automática de uma teoria.</div>

<!-- Checagem rápida: Fixe a cena e os demais pesos; peça a previsão antes de executar um quadro. -->

---

# Um neurônio artificial, por dentro

<MicroNeuron />

<div class="markov-source"><a href="https://pubmed.ncbi.nlm.nih.gov/13602029/">Referência do conceito: Rosenblatt (1958)</a></div>

<!--
**Siga o desenho da esquerda para a direita.** Cada círculo à esquerda contém um sinal. Cada seta tem o seu peso: é um multiplicador, não outra entrada. Σ junta as três contribuições com o viés. No limiar de zero ou mais, a saída é 1; abaixo, é 0.

**Interação.** Mantenha os demais pesos fixos, passe o peso 1 de 0,5 a 0,1 e aponte onde a saída vira. Use Reiniciar pesos para voltar. Os valores mudam porque alguém ajusta os controles: não é treinamento automático.
-->

---

# Flappy Bird: o perceptron no comando

<FlappyCanonical />

<!--
**Compare em passos.** Pause e observe os sinais do jogo entrando pelos nós x. Cada peso w multiplica uma entrada; o viés entra como termo adicional. A soma passa por um limiar e a saída decide bater a asa (1) ou não (0). Troque um peso ou o viés, repita o passo a partir do mesmo estado e confira se mudou a ação. Em modo manual, o jogo obedece à pessoa, não ao perceptron. Este demonstrador usa pesos escolhidos à mão, não treinados.
-->

---

# De pesos à mão para pesos aprendidos

<div class="teaching-goal"><b>Objetivo</b><span>Distinguir prever, medir o erro e ajustar pesos para explicar como a rede aprende sem receber regras prontas.</span></div>

<LearningBridge scene="hand" />

<!--
Fala: no Flappy nós escolhemos pesos para fazer a demonstração funcionar. No MNIST, damos exemplos e uma medida de perda; o ciclo ajusta parâmetros.
Abra com a pergunta: se ninguém escolher os pesos, como a rede sabe quais números mudar? Deixe a turma elaborar. No próximo slide, mostre primeiro onde ficam esses pesos; depois a turma verá a previsão e o ajuste.
-->

<!-- Checagem rápida: Se o palpite permanece errado, pergunte se a perda pode cair mesmo assim, e por quê. -->

---

# As três camadas da rede

<HiddenLayerIntro />

<!--
Mostre as três colunas antes do vídeo. A imagem fornece 28 × 28 valores. Cada neurônio da camada oculta calcula uma combinação ponderada dos 784 pixels, inclui um viés e passa o resultado pela ReLU, que deixa o positivo e corta o negativo para zero. Cada unidade usa pesos próprios; as 32 respostas intermediárias alimentam os 10 escores.
Pergunta rápida: o rótulo verdadeiro está na camada oculta? Não. Ele é usado no treino para medir a perda, não é uma entrada para classificar a imagem. "Oculta" quer dizer intermediária, não misteriosa nem invisível aos pesquisadores. Reticências abreviam os nós, não conexões esparsas. Os escores ainda não são probabilidades.
-->

---

# Um dígito atravessa a rede

<LearningBridge scene="pipeline" />

<!--
Fala: este é um dígito real do conjunto de teste. Os pixels entram, a rede produz dez pontuações e o maior valor vira o palpite. A perda usa a probabilidade atribuída ao rótulo verdadeiro: quanto menor essa probabilidade, maior a penalidade. Um palpite não muda só porque a perda já caiu um pouco.
Pergunta: se o rótulo é 7 e o palpite também é 7, o que ainda podemos medir? A confiança e a perda, sem confundir confiança com certeza.
-->

---

# O caminho de volta indica o ajuste

<LearningBridge scene="gradient" />

<!--
Fala: gradientes não são o erro viajando como uma substância. São indicações calculadas pela regra da cadeia: se um peso mudasse um pouco, para que lado a perda tenderia?
Pergunta: qual etapa realmente muda os pesos? O otimizador, depois que os gradientes foram calculados. Em seguida repetimos com mini-lotes de exemplos de treino. Um gradiente não contém a resposta certa nem altera os pesos sozinho. A taxa de aprendizado controla o tamanho do passo; não é garantia de que a próxima medição cairá em todo exemplo. Inspirado no caminho de volta por camadas do CS50 AI, Harvard: https://cs50.harvard.edu/ai/notes/5/.
-->

---

# Backpropagation: atribuir o erro

<BackpropVideo />

<!--
Retome o que a turma acabou de ver: o vídeo mostra a entrada, as camadas, as dez saídas, a comparação com o rótulo, a perda e as setas de gradientes no caminho de volta. Diga explicitamente: o otimizador é o passo que altera os pesos.
Pergunta do vídeo novo: o palpite continua 1 (55% → 53%), mas a probabilidade do 7 correto sobe de 20% → 22%. Ainda errou. O que melhorou? A perda caiu porque a rede deu mais probabilidade ao 7. A acurácia deste exemplo continua zero; não confunda com o 7 real do notebook, que mudou de 6 para 7.
-->

---

# Melhorar não é acertar tudo

<LearningBridge scene="results" />

<!--
Fala: os cartões mostram exemplos reais antes/depois. Treino é onde os pesos mudam; teste é uma coleção que ficou de fora. Generalizar é acertar casos novos, não só reproduzir o comportamento nos exemplos que ajustaram os pesos.
Pergunta: por que ainda há erros? Escrita ambígua, exemplos raros e uma rede pequena; 87,5% no teste significa que há 12,5% de erros neste recorte, não que o modelo “entende” todos os dígitos.
-->

---

# Vamos testar a rede

<DigitLearning />

<!--
Antes de clicar em “ver acerto” ou “ver erro”, peça um palpite sobre o dígito e o que foi difícil reconhecer. O teste não ajusta os pesos. Inspiração para prever antes de clicar e separar treino de teste: exercícios do Google ML Crash Course, https://developers.google.com/machine-learning/crash-course/neural-networks/interactive-exercises. No notebook, altere o número de neurônios para um experimento separado.
-->

---

# Da visão à linguagem

<div class="visual-equation"><span>LeNet</span><b>→</b><span>AlexNet</span><b>→</b><span>Redes para sequências</span></div>

<div class="note">São marcos para conectar ideias, não uma árvore genealógica única. Reconhecer padrões visuais prepara a intuição para aprender representações.</div>

<div class="pending">Este quadro é só uma ponte conceitual. A demonstração de convolução não faz parte deste percurso.</div>

---

<div class="eyebrow">03 · Representar e gerar linguagem</div>

# Uma RNN lê em sequência

<div class="teaching-goal"><b>Objetivo</b><span>Explicar como o contexto muda a próxima previsão e como uma cadeia dessas escolhas vira uma resposta.</span></div>

<ConceptSteps :labels="['Uma palavra', 'Estado atualizado', 'Próxima palavra', 'Novo estado']" />

<CourseVisuals mode="attention" />

<div class="cards two">
<div><b>A ideia</b><p>Carregar um estado enquanto a sequência é processada.</p></div>
<div><b>A pergunta</b><p>Como relacionar partes distantes sem depender apenas desse percurso?</p></div>
</div>

<!-- Checagem rápida: Peça que nomeiem o que a RNN carrega de um passo a outro e o que o Transformer relaciona. -->

---

# Embeddings: representar por coordenadas

<div class="teaching-goal"><b>Objetivo</b><span>Ver como um item vira uma representação que pode ser comparada com outras.</span></div>

<div class="visual-equation"><span>item / token</span><b>→</b><span>vetor de números</span><b>→</b><span>relações</span></div>

<div class="cards two">
<div><b>Definição</b><p>Uma representação numérica de um item em um espaço vetorial. O modelo pode comparar esses vetores.</p></div>
<div><b>Intuição visual</b><p>Em um mapa esquemático, <em>gato</em> e <em>cachorro</em> podem ficar mais próximos que <em>avião</em> porque aparecem em padrões de uso parecidos.</p></div>
</div>

<div class="note"><b>Importante:</b> proximidade mostra um padrão aprendido no contexto; não garante sinonímia, verdade ou ausência de viés. O mapa é uma metáfora visual, não as coordenadas reais do modelo.</div>

---

# Transformer: relacionar partes do contexto

<div class="visual-equation"><span>Tokens</span><b>↔</b><span>Atenção ao contexto</span><b>→</b><span>Representações</span></div>

<div class="note">O foco é a interação entre partes da sequência e a diferença em relação à recorrência. Sem derivar query, key e value.</div>

<TransformerStages />

---

# Como um modelo de linguagem aprende?

<div class="markov-slide-deck">No pré-treinamento de um modelo gerador, o próprio texto fornece exemplos de previsão.</div>

<div class="training-example"><div><small>Trecho visto pelo modelo</small><strong>A turma abriu o</strong></div><b aria-hidden="true">→</b><div><small>Próximo trecho no texto</small><strong>livro</strong></div></div>

<div class="cards three training-cards">
<div><b>1 · Prever</b><p>O modelo usa o trecho anterior para dar chances às alternativas.</p></div>
<div><b>2 · Medir</b><p>A perda é maior se ele dá pouca chance ao que veio de fato.</p></div>
<div><b>3 · Ajustar</b><p>O otimizador mexe nos pesos. O ciclo se repete em muitos trechos.</p></div>
</div>

<div class="training-bars" role="img" aria-label="Exemplo ilustrativo: a chance de livro sobe de 20% para 30%, enquanto a de caderno cai de 55% para 45% e outras ficam em 25%.">
  <b>Antes</b><div><span class="training-target" style="width:20%">livro · 20%</span><span class="training-alternative" style="width:55%">caderno · 55%</span><span style="width:25%">outras · 25%</span></div>
  <b>Depois</b><div><span class="training-target" style="width:30%">livro · 30%</span><span class="training-alternative" style="width:45%">caderno · 45%</span><span style="width:25%">outras · 25%</span></div>
</div>

<div class="note">Exemplo simulado. A chance de “livro” subiu e a perda caiu, mesmo com “caderno” ainda na frente.</div>

<!--
Este exemplo é do objetivo de próximo token, não de todo modelo de IA. O texto vem de um corpus; vários prefixos podem ser processados juntos durante o treino. O token observado é o alvo daquele exemplo, não a única continuação aceitável. Ao inferir, não temos esse gabarito.
Fonte sobre generalização e sequências inéditas: Bengio et al. 2003, JMLR, https://jmlr.csail.mit.edu/papers/v3/bengio03a. Apresentar lado a lado as fichas de contexto e o alvo vem da abordagem do MIT 6.390, aula 9, https://introml.mit.edu/_static/fall26/lectures/lec09/lecture09.pdf.
Checagem: se o modelo deu mais chance ao alvo, mas ainda escolheu outro, o que pode acontecer com a perda?
-->

---

# De representações a um texto novo

<NextTokenTrace />

<!--
Faça um passo por vez. O Transformer usa o pedido e os pedaços já gerados para calcular as chances do próximo token. A escolha pode ser determinística ou um sorteio da distribuição, conforme a configuração; os pesos não são recalculados nesses passos. O encadeamento é autorregressão. As fichas são simplificadas, não a saída real de um tokenizador.
O formato prefixo → alternativas para a próxima unidade → repita é uma adaptação visual da aula de Stanford CS324, https://ai-deeplang.github.io/large-language-models/lectures/modeling/. Fonte sobre uso do pedido sem gradientes: Brown et al. 2020, https://arxiv.org/abs/2005.14165.
-->

---

# Mudar o modelo ou mudar o contexto?

<div class="cards three training-cards">
<div><small class="phase-changing">PESOS MUDAM</small><b>Pré-treinamento</b><div class="phase-flow"><span>Textos</span><i>→</i><span>Pesos</span></div><p>Aprender regularidades de muitos exemplos.</p></div>
<div><small class="phase-changing">PESOS PODEM MUDAR</small><b>Pós-treinamento</b><div class="phase-flow"><span>Exemplos ou preferências</span><i>→</i><span>Pesos</span></div><p>Ajustar o modelo para, por exemplo, seguir instruções.</p></div>
<div><small class="phase-fixed">PESOS FIXOS</small><b>Na hora de usar</b><div class="phase-flow"><span>Contexto</span><i>→</i><span>Resposta</span></div><p>O pedido e o texto já gerado mudam a próxima previsão.</p></div>
</div>

<div class="note">Dar ao modelo um novo documento agora não equivale a treinar o modelo. Receber boa avaliação também não garante verdade.</div>

<!--
Pós-treinamento é uma família, não uma receita universal. Ouyang et al. 2022 mostram um caso de uso de demonstrações e preferências humanas: https://arxiv.org/abs/2203.02155. Não confunda contexto, busca ou memória do aplicativo com atualização dos pesos.
Checagem: se trocarmos só “chave” por “guarda-chuva” no pedido anterior, o que mudou? O contexto; não os pesos.
-->

---

# Produzir algo novo não é provar que é verdade

<div class="cards two training-cards">
<div><b>Combinar padrões</b><p>Markov já podia produzir sequências novas. Um modelo de linguagem usa padrões aprendidos e um contexto mais rico para produzir respostas.</p></div>
<div><b>Repetir ou inventar</b><p>O modelo também pode repetir trechos memorizados ou escrever algo plausível que não bate com os fatos.</p></div>
</div>

<div class="note">Para escrever um rascunho, plausibilidade pode ajudar. Para responder com fatos, confira a fonte. Uma saída nova não prova que foi verificada.</div>

<!-- Pergunte: o recado sobre a chave precisa ser encontrado em algum texto pronto? Não. A demonstração ilustra a composição, não prova que um trecho qualquer seja inédito nem que o modelo saiba se a chave existe. A próxima seção mostra como pedir e como fornecer evidências. Evidência de memorização em alguns modelos: Carlini et al. 2021, https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting. -->

---

# Pré-treinamento e fine-tuning: o que cada um ensina?

<div class="phase-task"><b>Um caso para os próximos três slides</b><span>Leia três artigos fictícios sobre sombra em praças. Resuma o que eles sustentam e cite a página.</span></div>

<div class="phase-duo">
<div><small>PRÉ-TREINAMENTO · pre-training</small><h3>Conhecimento de base</h3><div class="phase-flow"><span>Muitos textos</span><i>→</i><span>Prever trechos</span><i>→</i><span>Pesos</span></div><p>Aprende língua e associações sobre o mundo nos pesos. Não é um banco de dados verificado.</p></div>
<div><small>AJUSTE SUPERVISIONADO · SFT</small><h3>Especialização por ajuste</h3><div class="phase-flow"><span>Pedido</span><i>→</i><span>Exemplo de busca e citação</span><i>→</i><span>Pesos</span></div><p>O fine-tuning pode ensinar conteúdo de um domínio e um comportamento: se faltar fonte, não invente a página.</p></div>
</div>

<div class="note"><b>Para que serve?</b> Distinguir o que o modelo aprendeu em muitos textos do comportamento que aprendeu por bons exemplos.</div>

<!--
O caso das praças é fictício, não um estudo validado. As demonstrações podem vir de pessoas ou de outras fontes avaliadas; no SFT o sinal supervisionado é o exemplo-alvo. Mostre uma trajetória anotada: buscar três títulos → abrir os arquivos → citar a página que sustenta cada afirmação → indicar lacunas. SFT é uma forma de fine-tuning; ajustes de domínio e outras técnicas também podem fazer parte do pós-treinamento. O pré-treino costuma fornecer boa parte dos padrões amplos e associações factuais, mas nenhuma etapa é proprietária de “todo o conhecimento”. Exemplos de demonstrações e preferências: Ouyang et al., https://arxiv.org/abs/2203.02155; de trajetórias humanas de busca e citação: WebGPT, https://arxiv.org/abs/2112.09332. O melhor resultado relatado pelo WebGPT não deve ser atribuído ao RL isoladamente.
-->

---

# RL: aprender pelo resultado de uma tentativa

<div class="phase-journey" aria-label="Loop de treinamento por reforço"><span>Decidir</span><b>→</b><span>Usar a busca</span><b>→</b><span>Ler o resultado</span><b>→</b><span>Decidir de novo</span></div>

<div class="phase-duo">
<div><small>RLHF · FEEDBACK HUMANO</small><h3>Qual resumo é melhor?</h3><p>Pessoas comparam duas respostas. Essa preferência pode orientar a recompensa que guia o ajuste.</p></div>
<div><small>RLVR · RECOMPENSA VERIFICÁVEL</small><h3>O teste passou?</h3><p>Um verificador confere se a página citada existe e se o trecho está nela. Isso, sozinho, não prova que a conclusão está correta.</p></div>
</div>

<div class="note"><b>Teste o atalho:</b> se o teste der +1 por página válida, citar uma página real mas irrelevante pode render +1. Verifique se o trecho sustenta a afirmação.</div>

<!--
RL é uma técnica distinta: o modelo produz uma resposta ou sequência de ações, recebe uma recompensa e o treino modifica os pesos para favorecer ações que obtenham recompensa maior. A recompensa não precisa chegar a cada chamada; pode vir ao final. RLHF pode empregar um modelo de recompensa baseado em preferências, não pessoas observando cada tentativa. RLVR usa um critério verificável, como um teste, não garante que o critério mede a coisa certa. O exercício de citação é um verificador ilustrativo e parcial. Peça que a turma compare duas tentativas: A dá três páginas reais mas irrelevantes; B sustenta só duas afirmações e admite a lacuna. O objetivo é evitar premiar o atalho. RL é opcional; modelos e sistemas podem usar etapas e ordens diferentes. SFT e RL podem ser formas de fine-tuning no sentido amplo. Recompensas verificáveis em matemática/código são exemplos de pesquisa, não a receita da aula: DeepSeek-R1, https://doi.org/10.1038/s41586-025-09422-z.
-->

---

# Onde se ensina um agente a agir?

<div class="phase-duo">
<div><small>NO TREINO · PESOS PODEM MUDAR</small><h3>Ensinar um modo de agir</h3><div class="phase-flow"><span>SFT: exemplos de ações</span><i>ou</i><span>RL: tentativas com recompensa</span></div><p>Pode aprender quando buscar, ler o que voltou e mudar o próximo passo.</p></div>
<div><small>EM USO · PESOS FIXOS</small><h3>Informação atual da tarefa</h3><div class="phase-flow"><span>Modelo</span><i>↔</i><span>Aplicação e ferramentas</span></div><p>A aplicação conduz o ciclo, checa permissões e acrescenta ao contexto as respostas de ferramentas e trechos encontrados em documentos.</p></div>
</div>

<div class="note"><b>É possível montar um agente sem retreinar.</b> Para ler os três artigos, o modelo precisa ter acesso aos arquivos agora. O treino não concede esse acesso.</div>

<!--
Mostre o fio inteiro: pedido → o modelo propõe buscar → a aplicação checa permissão → a ferramenta devolve um resultado → entra no contexto → o modelo decide de novo. A busca é recuperada em tempo de execução (RAG quando serve evidência ao modelo), não um ajuste de pesos. Um produto pode atualizar o modelo em outra etapa, mas uma conversa comum não treina os pesos enquanto o agente atua. Checagem: qual parte muda se um arquivo é bloqueado? O que o agente pode fazer nesse contexto e nessa aplicação, não os pesos. AgentGym-RL é um exemplo de pesquisa em RL interativo com vários turnos, https://arxiv.org/abs/2509.08755; o slide não executa esse treinamento.
-->

---

<CursoCena id="USO-01" />

<!--
**Fala.** “Um chat é uma conversa com a aplicação. Eu faço um pedido; ela envia ao modelo as instruções e o contexto que escolheu, incluindo o histórico pertinente. Pergunto: ‘A aula de amanhã mudou de horário?’. O que vocês esperam que ele consulte antes de responder?”
**Faça.** Abra a conversa de demonstração, com um turno anterior que identifica Aurora. Mostre a pergunta sem aviso nem acesso à agenda. Não dependa de o chat errar ao vivo: tenha um cartão de resposta plausível sem fonte e outro que admite a lacuna, ambos identificados como exemplos.
**Cheque.** A turma diz de onde veio “Aurora” e por que esse detalhe não resolve o horário.
-->

---

<CursoCena id="USO-02" />

<!--
**Fala.** “Se eu der um exemplo de como quero receber a resposta, o formato pode melhorar sem que o chat saiba mais sobre a aula.”
**Faça.** Revele o pedido nu e depois um único exemplo de outro evento, com campos “resposta, fonte, lacuna”. Mostre o one-shot sem inserir as 20h na conversa. Em seguida peça passos verificáveis: “diga que fonte usou, o que ela sustenta e o que ficou sem confirmar”.
**Cheque.** Uma justificativa verificável não é acesso à cadeia privada de raciocínio, nem prova de que todo passo alegado ocorreu. É possível ter formato ótimo e não ter a evidência.
-->

---

<CursoCena id="RAG-01" />

<!--
**Fala.** “Aqui está o aviso que o modelo não tinha. Se eu colo apenas o aviso da Aurora, já dá para responder. Se tenho mil avisos, por que mandaria todos?”
**Faça.** Comece com o B escolhido à mão. Em seguida acompanhe a busca automática até a resposta “20h, conforme B”. Use a segunda opção para mostrar a variante em que o LLM pede para buscar e a aplicação executa. Só depois abra como o acervo foi preparado.
**Cheque.** A turma identifica quem executou a busca, o que foi recuperado e o que o LLM recebeu para escrever a resposta.
-->

---

<CursoCena id="RAG-02" />

<!--
**Fala.** “Um chunk é um trecho que a busca consegue devolver separadamente. Primeiro olhe o trecho que conserva a turma e a data. Agora tire o cabeçalho e veja o que se perde.”
**Faça.** Com papel ou animação, parta a mesma página de duas formas: corte por tamanho que perde o cabeçalho; corte por seção que preserva turma, ocorrência, texto e metadados da fonte. Mostre que sobreposição ou repetição de metadados é outra solução possível, não uma regra universal.
**Cheque.** Antes de revelar a resposta, peça que alguém aponte qual cartão pode ser citado e qual seria perigoso citar.
-->

---

<CursoCena id="RAG-03" />

<!--
**Fala.** “O embedding de busca ajuda a achar material que ainda não entrou no chat. Cada trecho recebe um vetor. A pergunta também recebe um vetor, comparável nesse mesmo espaço. A posição no desenho é uma ilustração, não uma medição.”
**Faça.** Use uma animação limpa: páginas → cartões → pontos; depois a consulta vira outro ponto. B e C aparecem próximos pelo vocabulário semelhante. Revele etiquetas de turma e data. Se mencionar busca híbrida, mostre “Aurora” como pista literal e o mapa como pista semântica, sem transformar o slide numa aula de algoritmos.
**Cheque.** “O vizinho mais próximo prova a resposta?” Não. C fala de outra turma. Diferencie esse embedding do vetor de entrada do Transformer: lá ele representa um token que já entrou; aqui ele ajuda a achar um trecho ainda fora do contexto.
-->

---

<CursoCena id="RAG-04" />

<!--
**Fala.** “O modelo não recebe o pontinho como prova. Recebe o texto recuperado e sua procedência. A turma Horizonte não cancela a aula da Aurora.”
**Faça.** Abra B e C lado a lado. Compare turma, ocorrência, autoria e hora; retire C. Passe só o trecho sustentado para o contexto. Mostre: “O aviso B remarcou a aula da Aurora para 20h.” Depois faça uma busca que não encontra fonte aplicável e mostre a saída sem resposta conclusiva.
**Cheque.** A turma precisa distinguir “não encontrei evidência” de “encontrei evidência de que não aconteceu”. O link deve abrir a própria fonte citada; Markdown não é PDF e não tem página inventada.
-->

---

<CursoCena id="TOOL-01" />

<!--
**Fala.** “O aviso diz o que foi comunicado. A agenda é outro sistema: consigo consultá-la agora? Posso ler sem ter autorização para mudar nada?”
**Faça.** Mostre o texto B de um lado e uma agenda fictícia do outro. Use um conector previamente preparado em conta/calendário de teste ou simulação local claramente marcada. Confira o escopo antes de consultar e revele A: 19h, sala 2.
**Cheque.** Qual fato veio do documento e qual veio do sistema? O resultado diferente não autoriza atualização. Não atribuir MCP a um conector pronto sem verificar como ele funciona.
-->

---

<CursoCena id="TOOL-02" />

<!--
**Fala.** “O modelo propõe a chamada. A aplicação decide se ela é permitida e executa. O resultado volta como contexto. Só então o modelo responde ou escolhe o próximo passo.”
**Faça.** Revele uma seta de cada vez: pedido → proposta de chamada com turma e ocorrência → validação e execução pelo aplicativo → resultado com status, fonte e hora → observação do modelo. Use a mesma chamada em todos os desenhos. Marque os papéis com cores e rótulos, não só com cores.
**Cheque.** Peça para alguém marcar quem executou e onde o resultado retornou. O LLM pode escrever sem ferramentas; o dado atual da agenda exige acesso.
-->

---

<CursoCena id="TOOL-03" />

<!--
**Fala.** “Essas três respostas não dizem a mesma coisa. Sem acesso, não consultei. Se o sistema falhou, não sei. Se a consulta autorizada retornou vazia, não achei ocorrência naquela fonte e naqueles filtros.”
**Faça.** Reapresente a chamada e altere só o retorno. Mostre ainda “quer que eu mude o horário?” como fronteira entre ler e escrever; não execute efeito externo.
**Cheque.** A turma formula uma frase diferente para cada retorno e diz o que teria de ser confirmado antes de uma escrita.
-->

---

<CursoCena id="SKILL-01" />

<!--
**Fala.** “O prompt é o pedido desta vez. O que vale reaproveitar é o método: confirmar turma e data, ler o aviso aplicável, citar a fonte e falar da lacuna. Uma skill pode empacotar instruções, exemplos e recursos, não é só uma frase salva.”
**Faça.** Mostre o conector pronto antes da construção. Transforme o texto livre em uma pequena ficha de procedimento. Reaplique a ficha a um aviso de outra turma: os dados mudam, o procedimento não.
**Cheque.** Não salvar dados sensíveis na skill nem confundir instrução reutilizável com autorização para chamar ferramentas.
-->

---

<CursoCena id="MCP-01" />

<!--
**Fala.** “Já usamos uma ferramenta. O novo problema é conectá-la a uma aplicação que não tem integração pronta. MCP padroniza essa conversa; não substitui o serviço, a ferramenta nem RAG.”
**Faça.** Desenhe pessoa → host (aplicação) → cliente MCP ⇄ servidor MCP ⇄ sistema. Marque onde ficam os dados e onde o aplicativo controla a chamada. Deixe tools, resources e prompts como segunda revelação: capacidade chamável, dados identificáveis e modelo de interação, respectivamente.
**Cheque.** A turma aponta quem armazena a agenda e quem a consulta. Nem toda API é MCP; nem todo conector é MCP.
-->

---

<CursoCena id="MCP-02" />

<!--
**Fala.** “Primeiro descubro o que o servidor oferece. Depois escolho uma ferramenta permitida; passo os dados e vejo voltar resultado ou erro. O protocolo não faz o resultado virar verdadeiro.”
**Faça.** Use catálogo fictício da agenda: descoberta → descrição de `consultar_agenda` → entrada Aurora/08-12 → saída encontrada. No segundo ensaio, mude para consulta sem correspondência. Não injete fatos da agenda no estado vazio. A simulação offline é reserva explícita, não prova de conexão real.
**Cheque.** A turma acompanha que etapa retornou o quê; nenhuma ficha deve aparecer no teste sem correspondência.
-->

---

<CursoCena id="MCP-03" />

<!--
**Fala.** “Vamos trocar só o serviço. O padrão de conexão fica; a API agora retorna um campo de um prontuário inventado. Primeiro peçam uma leitura, não um diagnóstico.”
**Faça.** Mostre a REST de teste com um ID inventado, descreva entradas/saídas e aplique a skill de construção de MCP. Inspecione o catálogo antes de chamar. Ensaie um ID válido, um inexistente e uma consulta fora do escopo. Use dados sintéticos, sem rede clínica e sem escrita; se a oficina não estiver pronta, mostre o contrato, mas diga que foi apenas demonstração.
**Cheque.** O ID válido devolve o campo correto; inexistência e falta de permissão são distintas; nenhuma alteração é feita. Grafos ficam depois desse arco, como extensão, não como pré-requisito.
-->

---

<CursoCena id="AG-01" />

<!--
**Fala.** “Voltaram duas fontes: a agenda, às 19h, e o aviso da coordenação, às 20h. Não são duas respostas do mesmo sistema. O que falta descobrir antes de dizer se a aula vai acontecer?”
**Faça.** Mostre A e B com origem e hora. Não mostre C até a turma escolher a próxima consulta. Quando C voltar, compare as turmas. Peça uma resposta curta que cite B e não confunda Horizonte com Aurora.
**Cheque.** O próximo passo deve reduzir uma incerteza específica. Consultar mais por consultar não melhora a resposta.
-->

---

<CursoCena id="AG-02" />

<!--
**Fala.** “No workflow, nós definimos antes as etapas e as condições. No agente, dentro das regras, o modelo também pode escolher o próximo passo com base no que voltou. Isso não faz dele a melhor opção em todo caso.”
**Faça.** Desenhe os dois caminhos, lado a lado. Dê a ambos a mesma agenda, o mesmo quadro de avisos, a mesma regra de autoridade e até duas consultas. Rode um caso simples em que os dois acertam e um caso que exige escolher como verificar uma lacuna. O workflow pode ter ramificações bem programadas.
**Cheque.** A turma escolhe a solução mais simples que dá conta de cada caso. Não faça o workflow perder de propósito só para justificar o agente.
-->

---

<CursoCena id="AG-06" />

<!--
**Fala.** “Vamos escrever a tarefa que o agente de fato vai resolver. Para qual turma e qual aula? Quais fontes ele pode ler? O que ele deve devolver se a fonte oficial estiver fora do ar?”
**Faça.** Preencha o contrato com Aurora e 08/12. Peça à turma para definir a condição que exige revisão.
-->

---

<CursoCena id="AG-03" />

<!--
**Fala.** “Por dentro, o modelo prevê e acrescenta um token. Por fora, a aplicação recebe uma proposta, controla a ferramenta e devolve o resultado para uma nova decisão. É esse programa ao redor que chamamos de harness.”
**Faça.** Comece no loop externo e abra o interno depois. No desenho do harness, marque quem guarda o objetivo e o estado, quem valida permissões e chamadas, e quem aplica orçamento, registros e parada. Faça a turma seguir uma volta completa com um resultado visível.
**Cheque.** Pergunte quem executa e quem pode impedir a execução. Não confundir geração de texto com execução de ferramentas.
-->

---

<CursoCena id="AG-07" />

<!--
**Fala.** “Aqui o código simula a decisão que o modelo proporia. Antes de clicar, digam o que faria o agente consultar de novo.”
**Faça.** Rode a confirmação e depois “Agenda já atualizada”. Conte as consultas. Compare com o quadro indisponível.
-->

---

<CursoCena id="AG-08" />

<!--
**Fala.** “A decisão parece útil, mas a aplicação pode barrá-la. Como isso aparece no rastro?”
**Faça.** Compare falta de acesso e orçamento de uma consulta. A agenda foi lida e o quadro ficou sem consulta.
-->

---

<CursoCena id="AG-04" />

<!--
**Fala.** “Podemos guardar que, naquela execução, a agenda divergiu do aviso. Isso não torna 20h o horário de toda aula. O que quero reaproveitar é também o procedimento de conferir a turma e a data.”
**Faça.** Distribua três fichas: episódio (A e B divergiram naquela execução); informação durável, com fonte e validade (qual quadro a coordenação usa); procedimento (regra de verificação e parada). Risque o horário antigo quando não for mais válido.
**Cheque.** Diga o que pode ser reaproveitado e o que tem de ser recuperado de novo. Não gravar dado privado do prontuário para uma demo.
-->

---

<CursoCena id="AG-05" />

<!--
**Fala.** “Se o cancelamento for de Aurora e estiver confirmado no aviso aplicável, respondo isso. Se o quadro falhou, não afirmo que a aula está mantida. Se os limites forem atingidos, passo a revisão para quem pode confirmar.”
**Faça.** Mostre três saídas: responder com fonte, consultar novamente dentro do orçamento ou pedir revisão. Rode C2 e depois D; preserve um rastro curto: consulta, evidência, decisão e motivo da parada. Não escreva na agenda.
**Cheque.** As três variantes precisam produzir resultados diferentes: 20h com B, cancelamento com C2, ou último horário 20h com status atual não verificado. A turma aponta o próximo responsável no caso de lacuna.
-->

---

<CursoCena id="AG-09" />

<!--
**Fala.** “Antes de executar, vamos escrever o que deveria acontecer em cada cenário.”
**Faça.** Compare fonte, motivo da parada e consultas realmente executadas.
-->

---

<CursoCena id="PRAT-01" />

<!--
**Fala.** “Antes de escolher um framework, diga o trabalho que quer delegar, o que ele pode ler, o que nunca deve fazer e que caso provaria que funcionou.”
**Faça.** Preencha uma ficha com o caso da agenda: entrada, fontes, saída esperada, permissões, regra de parada e critérios. Teste e observe com casos normal, turma errada, conflito, sem fonte e ferramenta indisponível. Mostre no registro onde o erro apareceu.
**Cheque.** Uma descrição de ferramenta ou um protótipo que apenas roda não passa sem comparar saída contra uma referência.
-->

---

<CursoCena id="PRAT-04" />

<!--
**Fala.** “Agora vocês vão mudar uma condição e verificar o efeito.”
**Faça.** Execute a Aurora, mude o cenário para quadro indisponível e rode os testes. Faça a turma prever o rastro com uma consulta disponível.
-->

---

<CursoCena id="PRAT-02" />

<!--
**Fala.** “O mecanismo se mantém; muda o trabalho que exigirá verificação humana.”
**Faça.** Entregue três fichas: **medicina**, localizar um dado em prontuário sintético e citar campo e data, sem diagnóstico; **direito**, recuperar um precedente e conferir tribunal, data, tese e vigência, sem inventar citação; **negócios**, comparar duas propostas, citar a cláusula que sustenta a diferença e não aprovar contrato ou enviar nada. Cada grupo nomeia fonte, ferramenta, risco e revisor.
**Cheque.** Uma tarefa só vira demo se os limites, dados de ensaio e gabarito estiverem visíveis. Não chamar o exemplo de validação clínica ou jurídica.
-->

---

<CursoCena id="PRAT-05" />

<!--
**Fala.** “Vamos trocar o assunto e manter a estrutura da solução.”
**Faça.** Cada dupla monta duas saídas e entrega a ficha a outra dupla. Com os slides, representem a ferramenta com um cartão de retorno e simulem as ações no papel.
-->

---

<CursoCena id="PRAT-03" />

<!--
**Fala.** “O teclado prevê uma palavra; para a tarefa seguinte, o que muda não é só a inteligência do texto. Muda qual informação ou ação o sistema precisa obter.”
**Faça.** Dê quatro cartões: completar frase; localizar o aviso; consultar agenda; decidir diante de fontes divergentes. A turma escolhe o mecanismo, nomeia a evidência e diz quando o sistema deve parar.
**Cheque.** O projeto final exige uma tarefa pequena, fonte verificável, limite de atuação e um caso que poderia fazê-lo falhar. MCP é forma de conexão quando apropriada, não substituto para os outros mecanismos.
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
