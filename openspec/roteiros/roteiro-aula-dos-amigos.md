# Aula dos Amigos · roteiro de apresentação

[Prévia de referência](https://fams.github.io/ia-para-amigos-preview/?v=d81a06c) · [Parecer didático](../reviews/auditoria-didatica-61.md)

## GUIA DO PROFESSOR · Como a IA escreve? Quando dá para confiar?

Aula dos Amigos · 97 min

Roteiro de apresentação para médicos, advogados e profissionais de negócios. A turma acompanha uma previsão, produz uma resposta e testa uma tarefa que poderia delegar.

### Duas perguntas no quadro

**1. Como apareceu uma frase que eu não escrevi?** A turma vai usar a saída de uma previsão como entrada da próxima, primeiro com letras, depois com pedaços de texto.

**2. Se a frase parece boa, o que ainda falta conferir?** A turma vai separar o que leu em um documento, o que consultou em um sistema e o que ainda exige confirmação humana.

### Como conduzir

Os parágrafos em preto são fala sugerida. As orientações em verde são ações de palco. Faça a pergunta do título, dê tempo para um palpite e só depois revele o exemplo. Use a resposta esperada para verificar a compreensão sem exigir a formulação literal.

**Tempo de ensaio.** 38 minutos de teoria e dois de margem. Mais 57 de prática, com a oficina e a revisão incluídas. Abrir os arquivos e verificar acessos antes de começar. O tempo é uma estimativa.

**Referência.** As rotas indicam onde estão os materiais na prévia de 61 slides. A nova ordem é de apresentação. As cenas identificadas como novas usam o quadro ou as fichas do fim deste guia. Não pressupõem que os slides ou o notebook já tenham sido corrigidos.

**Preparação.** Deixe os dois vídeos disponíveis. Separe fichas, papel e canetas. Para a oficina, prepare a skill em ambiente de teste ou use a atividade em papel. Os casos e horários são fictícios.

## A · ABERTURA · Como vocês chegaram a essa resposta?

[Slides de referência   1–4](https://fams.github.io/ia-para-amigos-preview/1?v=d81a06c) · 00–04 min

*Palco · 1 · Escreva no quadro “A aula de amanhã mudou de horário?”. Aguarde. Não revele os avisos.*

Se eu perguntar isso agora e o chat me disser “mudou para as oito”, quem aqui mudaria a hora de sair de casa? O que vocês iam pedir antes?

*Palco · Anote duas respostas da sala. Se alguém pedir o aviso ou a agenda, circule a palavra “fonte”.*

Talvez ele escreva uma resposta impecável. Quero separar duas curiosidades. Como ele escreveu aquela frase? E como eu vou descobrir se posso sair de casa uma hora mais tarde?

*Palco · 2–3 · Passe pelo filme sugerido e pare no teclado. Peça à turma um exemplo que ela já usou hoje.*

A gente chama de inteligência artificial um conjunto bem amplo de sistemas que realizam tarefas como reconhecer imagens, recomendar um filme ou produzir texto. O streaming olha para o que eu assisti e sugere um filme. O teclado usa o que eu escrevi. Hoje vamos acompanhar o modelo de linguagem de grande porte, o LLM, que gera texto num chat. “Vou chegar mais...” O que apareceu na cabeça de vocês?

*Palco · 4 · Cubra os finais. Leia as duas frases com o mesmo ritmo.*

“Para escapar da chuva, ele abriu o...” Agora, “Para entrar em casa, ele abriu o...” O fim que eu dei a vocês foi exatamente o mesmo. Quem trocou de resposta? Qual palavra lá atrás fez você trocar?

Se você pensou em guarda-chuva e depois em portão, já viu o efeito. Outra resposta também vale. Até aqui a gente tem palpites. Para falar em frequência, vamos precisar contar.

**O que podemos afirmar a partir do voto da sala?**

**Resposta esperada**  
Uma pista anterior mudou as expectativas de algumas pessoas. Ainda não medimos a frequência dessas palavras num livro.

> Vamos voltar no tempo por uma razão bem simples. Se eu trocar a próxima palavra pela próxima letra, consigo mostrar a vocês a conta inteira.

## B · A PERGUNTA DE MARKOV · Pode haver regularidade quando um resultado depende do outro?

[Slides de referência   4 → 5–7](https://fams.github.io/ia-para-amigos-preview/4?v=d81a06c) · 04–07 min

*Palco · Nova cena · Abra a ficha das bolinhas. Mostre primeiro apenas a passagem de uma bolinha. Depois revele as três contagens.*

Esta bolinha vai bater nos pinos e cair numa das sete casas. Um sorteio dá um resultado. A distribuição diz como as chances se repartem entre todas as casas. Ela tem de cair em algum lugar. Se eu somar as chances de todas as casas, dá 100%, ou 1.

Vamos olhar a casa do meio. De dez bolinhas, cinco caíram aqui. Então a chance é de 50%? Calma. Cinquenta por cento foi o que aconteceu nessas dez quedas. A isso a gente chama frequência observada.

Com cem, deu 28%. Com mil, 28,4%. A chance calculada para esse tabuleiro ideal é 31,25%. Reparem que continua havendo diferença. A lei dos grandes números diz que, sob condições adequadas, a proporção tende à chance à medida que repetimos o experimento. Ela pode até se afastar por um tempo.

*Palco · 5 · Mostre o retrato. Passe da pergunta de Nekrasov à resposta de Markov.*

Neste tabuleiro, uma queda não muda a chance da seguinte. Isso é independência. No começo do século passado, discutia-se se ela era indispensável para as médias se estabilizarem. Em 1906, Markov mostrou que certas sequências dependentes também admitem essa regularidade.

*Palco · 6–7 · Aponte as duas barras. Depois avance três letras de “Algum tempo hesitei”.*

Em 1913 ele examinou 20 mil letras de um texto de Pushkin. Depois de vogal, vieram 12,8% de vogais. Depois de consoante, 66,3%. Quem está dentro dos 100% de cada barra?

**O que mudou entre as duas contagens?**

**Resposta esperada**  
O grupo de partida. Se as letras fossem independentes, esperaríamos aproximadamente a mesma proporção de vogais nos dois grupos. As barras mostram dependência no texto. A demonstração matemática sobre estabilização é uma questão distinta.

> Vamos pegar Machado. O A abre a linha. O L registra o primeiro par. O G registra o segundo. E se eu der uma linha a cada letra?

## C · BRÁS CUBAS E OUTROS TRÊS LIVROS · Como fazer uma tabela escrever?

[Slides de referência   8–10](https://fams.github.io/ia-para-amigos-preview/8?v=d81a06c) · 07–11 min

*Palco · 8 · Antes do vídeo, aponte linha e coluna. Exiba o corte de quatro livros, 1 min 23 s. Deixe a animação correr sem descrevê-la por cima.*

Na frase curta nós pulamos os espaços. Agora o par tem de estar dentro da mesma palavra. Prestem atenção em duas coisas. Onde a letra que chegou vai cair? E o que a altura das barras quer dizer quando a tabela gira?

*Palco · Depois do filme, peça que alguém reconstrua A → L → G. Use a ficha do vídeo se precisar voltar a um quadro.*

A cor escureceu com a contagem. Para dar altura à barra, dividimos cada contagem pelo total da sua linha. Em cada linha que tem observações, as chances somam 1. Na edição usada de Brás Cubas, todas as 3.392 vezes em que Q teve outra letra em seguida, veio U.

Nos quatro livros, comparamos a mesma pergunta, “depois de A, o que vem?”. Há semelhanças e diferenças. Quatro livros permitem essa comparação. Ainda não sabemos quanto se deve ao autor ou à época.

*Palco · 9 · Reinicie em A. Sorteie uma vez. Espere antes de usar a letra.*

O que está escrito até agora? Só A. O sorteio fez uma proposta. Alguém aqui vai apertar “Usar letra sorteada”. Qual régua vocês querem que eu abra agora?

A da letra que acabou de entrar. Olhem o que a gente fez. A saída da primeira escolha passou a fazer parte da segunda previsão. Se eu repetir, a tabela começa a escrever. A régua de mil posições aproxima as frequências do livro.

*Palco · 10 · Compare o mesmo número 500 depois de U, QU e OU.*

**O número mudou? Então por que saíram L, E e T?**

**Resposta esperada**  
Mudou o contexto e, com ele, a distribuição. Para saber se ficou melhor, teríamos de testar em texto separado. Contextos raros podem ter poucos exemplos.

> Já que depois de Q o U era tão esperado, quanto de novidade ele trouxe?

## D · SHANNON · O que uma letra esperada nos conta?

[Slides de referência   11–13](https://fams.github.io/ia-para-amigos-preview/11?v=d81a06c) · 11–13 min

*Palco · 11 · Peça uma aposta sem informação. Revele QUE. Peça outra, sem fazer uma nova rodada de votação.*

Shannon mudou a pergunta. Depois de ver o começo, quanto de incerteza ainda sobra?

*Palco · 12 · Aponte as duas fileiras. Diga que são fichas inventadas para o exercício.*

Na primeira fileira há quatro fichas de cada letra. Na outra há oito A, quatro B, dois C e dois D. Se eu tirar um D da segunda, você se surpreende mais do que se eu tirar um A. Mas a pergunta sobre a fileira inteira é outra. Em qual delas vocês ficam mais no escuro antes de eu tirar a ficha?

Na primeira, todas as opções têm a mesma chance. A medida da surpresa média, levando em conta a chance de cada saída, é a entropia.

*Palco · 13 · Mostre as tiras de 32 e 28 bits. Não construa a tabela toda durante a fala principal.*

Um bit pode assumir dois valores, 0 ou 1. Se quem escreve e quem lê conhecem a tabela, dá para gastar menos bits com o sinal mais frequente. Com as mesmas 16 fichas, a mensagem passou de 32 para 28 bits e dá para ler tudo de volta. A regularidade serviu para economizar.

**O D ficou mais importante por ser raro?**

**Resposta esperada**  
Ele ficou mais inesperado nessa distribuição. A importância depende do que a mensagem significa para alguém.

> Guardem essa ideia de surpresa. Daqui a pouco vamos medir o erro de uma rede olhando a chance que ela deu à resposta certa. Antes, quero que vocês controlem um pássaro.

## E · DO PESO À DECISÃO · O que faz o pássaro bater a asa?

[Slides de referência   14–16](https://fams.github.io/ia-para-amigos-preview/14?v=d81a06c) · 13–17 min

*Palco · 16 · Mostre primeiro um quadro parado do jogo. Peça uma previsão. Volte ao 14 e ao 15 para mostrar o mecanismo.*

O pássaro está caindo, o vão está aqui na frente. Se eu der o controle para vocês, apertam o botão agora ou esperam? Que informação vocês usaram?

Eu poderia tentar escrever uma regra para cada situação. Outra possibilidade é dar um peso a cada pista. Uma pista puxa a decisão para um lado, outra puxa para o outro. Esse tipo de decisão aparece no perceptron, estudado por Rosenblatt nos anos 1950.

*Palco · 15 · Reinicie os pesos. Mantenha as entradas 0,8, 0,3 e 0,2. Aponte as três contribuições.*

A primeira pista, com peso 0,5, contribui com 0,40. A segunda tira 0,15. A terceira tem peso zero. Sobram 0,25. O viés é um ajuste de base que está em zero. Aqui a regra é simples. Se o total chegar a zero ou passar dele, a saída é um.

Agora eu vou reduzir o primeiro peso para 0,1. Antes de mexer, alguém arrisca o que acontece? A primeira parcela cai para 0,08. Tirando 0,15, dá menos 0,07. A decisão virou.

*Palco · 16 · Retorne ao jogo. Pause, avance um quadro, reinicie no mesmo estado e altere apenas um peso ou o viés. Observe a ação e a soma. Não prometa que qualquer mudança inverterá a decisão.*

**Se agora ele foi mais longe, quem aprendeu a jogar?**

**Resposta esperada**  
Nós ajustamos os pesos. O programa só executou a decisão. Sortear valores também não usa o erro para orientar a mudança.

> E se eu der exemplos e deixar o próprio treino descobrir quais pesos vale a pena mudar?

## F · DÍGITOS ESCRITOS À MÃO · Como a rede aprende com o erro?

[Slides de referência   17–23](https://fams.github.io/ia-para-amigos-preview/17?v=d81a06c) · 17–22 min

*Palco · 17–19 · Apresente a imagem antes do gabarito. Faça a turma dizer o dígito e só depois percorra as três colunas.*

Uma fotografia de 28 por 28 tem 784 pontos. Cada ponto entra como um número. A primeira camada recebe esses valores. A camada do meio combina os pontos e produz 32 sinais. Onde está escrito ReLU, pensem numa regra que deixa passar um valor positivo e zera o negativo.

Na saída ficam dez pontuações, uma para cada dígito. Para ler como chances, a rede converte esse placar em valores positivos que somam 1. As porcentagens que vocês veem já passaram por essa conversão.

O gabarito estava comigo. Quem viu o desenho foi a rede. Agora eu olho quanta chance ela deu ao dígito certo. Lembram da surpresa? Se a resposta certa parecia muito improvável para ela, a perda é alta.

*Palco · 20–21 · Aponte a seta de volta, faça a pergunta e passe o vídeo de 39 s. Evite explicar o ciclo duas vezes.*

Quando o filme terminar, me digam em que momento um peso realmente mudou.

A volta calcula como pequenas mudanças nos pesos afetariam a perda. É a retropropagação. Quem usa essa informação para dar o passo é o otimizador.

*Palco · 22–23 · Mostre um erro real. Para a comparação abaixo use a ficha de apoio, amostra 6 do arquivo, contando a partir de zero.*

Era um 2. Antes, a rede apostou em 1. Depois, em 3. Continua errando. Mas a chance que ela deu ao 2 passou de cerca de 10% para 31%. Melhorou em quê?

A perda caiu. Aquele exemplo ainda conta como erro. Os 87,5% são o resultado em duas mil imagens separadas para teste. Os botões mostram registros salvos.

**Que dado preciso guardar fora do treino para saber se ela generalizou?**

**Resposta esperada**  
Exemplos que ela ainda não usou para ajustar os pesos.

> Até aqui a rede olhava uma imagem e escolhia um dígito. Agora ela vai olhar o que já foi escrito e prever o próximo pedaço de texto.

## G1 · REPRESENTAÇÃO · Como uma palavra vira números?

[Slides de referência   24 → 26](https://fams.github.io/ia-para-amigos-preview/24?v=d81a06c) · 22–25 min

*Palco · 24 · Troque a imagem pelo recado “Leve a chave.”. Desenhe quatro peças, incluindo o ponto. É uma divisão possível para a aula.*

Na imagem, a gente já tinha os pixels. Quando eu escrevo “chave”, o que vai entrar na rede?

Um programa divide o texto em unidades chamadas tokens. Um token pode ser uma palavra, parte dela ou até a pontuação. Cada unidade recebe um identificador. Se eu der o número 82 para “chave” e 83 para “janela”, elas ficaram parecidas só porque os números são vizinhos?

*Palco · 26 · Nova cena no quadro. Desenhe dois eixos, facilidade de transportar e tamanho. Peça posições para chave, moeda e geladeira.*

Eu escolhi o que cada eixo significa. Vocês escolheram as posições. Os dois números que localizam cada objeto formam um vetor. Se eu trocar o eixo de tamanho pelo de valor financeiro, a vizinhança pode mudar.

Nos anos 1950, Osgood e colegas já estudavam como as pessoas avaliavam conceitos em escalas. Outra linha de pesquisa passou a contar em que contextos as palavras apareciam. Mais adiante, pesquisadores extraíram dimensões dos próprios textos. E redes passaram a aprender vetores junto com a tarefa de prever.

Hoje, o identificador do token permite buscar uma linha de números aprendidos. Esse vetor de entrada é um embedding. A proximidade depende do que foi aprendido. As dimensões reais costumam ser numerosas e vêm sem os nomes que eu acabei de inventar.

**A linha de Markov e a linha de entrada do modelo dão a mesma coisa?**

**Resposta esperada**  
Em Markov já encontramos a distribuição da próxima letra. Aqui recuperamos características para a rede trabalhar. As duas tabelas podem ficar fixas durante o uso.

> A palavra “chave” já tem um vetor. E se, para escolher um verbo, eu precisar saber se alguém falou em uma chave ou em várias lá atrás?

## G2 · MEMÓRIA DA SEQUÊNCIA E ATENÇÃO · Quem ficou sobre a mesa?

[Slides de referência   25 → 27](https://fams.github.io/ia-para-amigos-preview/25?v=d81a06c) · 25–28 min

*Palco · Exemplo novo. Escreva “A chave que os convidados deixaram perto dos livros, depois da reunião de ontem, ___ sobre a mesa”. Ofereça “ficou” e “ficaram”. Espere.*

O que vocês olharam para decidir? Os convidados estão no plural. Os livros também. Mas o que ficou sobre a mesa foi a chave.

*Palco · Troque apenas “A chave” por “As chaves”. Mantenha o restante visível. Agora a continuação esperada é “ficaram”.*

A resposta mudou por causa de uma pista lá atrás. Para a rede, o problema é fazer essa informação chegar ao ponto da previsão.

*Palco · 25 · Passe uma ficha de mão em mão. A ficha representa o estado que uma rede recorrente atualiza. Use a frase do quadro no lugar do trecho curto da agenda.*

Numa rede recorrente, a RNN, a cada passo eu recebo o que veio antes e atualizo uma espécie de resumo numérico. Se a pista se perder no caminho, vai fazer falta no fim.

*Palco · 27 · Mostre a Figura 1 do artigo de 2017 brevemente. Na segunda aba, ligue a posição que faz a previsão às pistas anteriores no quadro.*

No Transformer, a atenção permite comparar a posição atual com várias anteriores. Imaginem uma consulta procurando pistas. A consulta e as chaves ajudam a calcular quanto considerar de cada posição. Os valores trazem o conteúdo que será combinado. É o papel dessas três letras, Q, K e V.

No gerador causal, a posição que prevê só usa o que já está disponível. Cubram a resposta. Deixar a rede olhar a palavra que queremos prever seria entregar o gabarito.

**Na segunda frase, precisamos treinar outra rede?**

**Resposta esperada**  
Os pesos continuam iguais. A sequência mudou e, com ela, a representação que a rede constrói para aquele contexto. As setas do quadro ilustram uma possibilidade, sem medir a atenção de um modelo.

> Temos uma representação do que veio antes. Agora vamos ver o que acontece quando a rede precisa escolher uma continuação.

## H · GERAÇÃO · Em que instante prever vira escrever?

[Slides de referência   28–31](https://fams.github.io/ia-para-amigos-preview/28?v=d81a06c) · 28–32 min

*Palco · 28 · Mostre “A turma abriu o...” e cubra a palavra seguinte. Depois revele “livro”.*

Quem escreveu esse texto já deixou o gabarito para o pré-treino. O modelo tenta prever a próxima unidade, mede a perda e ajusta os pesos. Na simulação, “livro” sobe de 20% para 30%. “Caderno” ainda está à frente. É a mesma situação daquele 2 que continuava perdendo.

*Palco · 29 · No slide, pare antes do primeiro clique. Para as duas rotas use a ficha de geração. As alternativas extras são uma nova encenação, com números didáticos.*

Agora sou eu que vou pedir um recado. “Escreva três palavras para eu lembrar da chave.” Quem tem o gabarito da próxima palavra? Ninguém. Estamos usando o modelo.

O placar da saída vira uma distribuição sobre os tokens possíveis. Vamos fingir que o nosso vocabulário aqui só tem três opções. Leve, 60%. Pegue, 30%. Não, 10%. A soma deu quanto?

*Palco · Peça um número de 1 a 100. Se cair em “Leve”, anexe a palavra. Em seguida faça o contraste com 96. Na ficha, cada escolha abre outra linha.*

Agora o que entra de volta? O meu pedido e a parte que já ficou escrita. Se saiu “Leve”, posso continuar com “a”. Se saiu “Não”, faz sentido considerar “esqueça”. Olhem como mudaram as opções sem que eu treinasse coisa alguma.

*Palco · Conclua “Leve a chave.” no 29. No quadro, complete também “Não esqueça dela.”. Explique que há métodos de escolha diferentes, inclusive tomar a opção mais provável.*

**O que transformou uma previsão isolada num recado?**

**Resposta esperada**  
Escolher, anexar ao contexto e prever outra vez até parar. É a resposta à primeira pergunta da aula. Esse é o mecanismo do gerador de texto que estamos estudando.

> 30–31. Conseguimos escrever dois recados. Algum deles prova que eu tenho uma chave comigo? Então como se ensina o modelo a admitir que falta informação?

## I1 · TREINAMENTO · Dá para ensinar alguém a citar sem lhe dar a notícia?

[Slides de referência   32–33](https://fams.github.io/ia-para-amigos-preview/32?v=d81a06c) · 32–35 min

*Palco · 32 · Use um único conjunto de três textos fictícios sobre praças. Mostre só P1, página 2, da ficha de busca. Vamos reutilizá-lo depois.*

Imagine que eu queira um assistente para ler relatórios da prefeitura. Ele já aprendeu muito sobre língua prevendo continuações de textos. Agora eu quero que, ao responder, ele mostre de onde tirou a informação.

Vou dar um exemplo resolvido. O pedido é “O que protege do sol?”. A resposta que eu gostaria de ensinar é “Segundo P1, página 2, a copa das árvores reduz a incidência direta de sol sobre os bancos”. Se a pergunta for sobre o bairro e o texto não disser, quero que ele admita a lacuna.

Quando usamos exemplos desse tipo para ajustar os pesos, temos um ajuste supervisionado. É o que aparece como SFT.

*Palco · 33 · No quadro, escreva tentativa → avaliação → ajuste dos pesos. Ponha duas respostas lado a lado antes de dizer qual prefere.*

Uma resposta cita três páginas reais, mas nenhuma sustenta a conclusão. A outra cita uma página que sustenta o que foi dito e reconhece o que falta. Se eu pagar um ponto por página existente, quem ganha? E quem fez o melhor trabalho?

No aprendizado por reforço, o resultado de uma tentativa fornece um sinal para ajustar o comportamento. Esse sinal pode vir de preferências humanas ou de uma regra verificável. São as ideias por trás de RLHF e RLVR. Escolher o que vale ponto faz diferença.

**Em que momento essa tentativa vira aprendizagem?**

**Resposta esperada**  
Quando a avaliação é usada para ajustar o modelo. Uma consulta bem-sucedida durante o uso pode terminar sem alterar peso algum.

> O assistente aprendeu a citar. Agora eu vou perguntar por um aviso que a coordenação acabou de publicar. Onde esse aviso entrou?

## I2 · CONTEXTO E FATOS · O que o chat recebeu de mim?

[Slides de referência   34–36](https://fams.github.io/ia-para-amigos-preview/34?v=d81a06c) · 35–38 min + 2 de margem

*Palco · 34–35 · Volte à pergunta inicial. No relógio do exercício é 7 de dezembro de 2026, às 16h. “Amanhã” é 8 de dezembro. Use o chat encenado ou uma conversa de teste sem fontes conectadas.*

Eu começo dizendo “Minha turma é Aurora”. Agora pergunto “A aula de amanhã mudou de horário?”. O que eu já entreguei? O nome da turma. E a data, se a aplicação fornecer esse relógio. Quem entregou a decisão da coordenação?

*Palco · Espere. Se o chat real arriscar um horário, peça a passagem que o sustenta. Se admitir que não sabe, pergunte à turma o que faltou.*

Vamos separar a forma da resposta do conteúdo. Primeiro eu peço “Diga a conclusão, a fonte e o que falta confirmar”. Isso é uma instrução de formato.

*Palco · 36 · Novo exemplo preenchido. Escreva o pedido e a resposta do outro evento. Mantenha o aviso da Aurora escondido.*

“Reunião do conselho. O memorando 7 mudou a reunião das duas para as três. O que mudou?” Eu mostro uma resposta pronta. “Passou para as três da tarde, segundo o memorando 7. A sala ainda precisa ser confirmada.”

Agora faço a mesma pergunta sobre a Aurora. Dei um exemplo completo. Isso é o que se chama one-shot. Qual seria uma boa resposta?

“Não consigo confirmar a mudança. Recebi a turma e a data. Falta o aviso da coordenação.”

**O exemplo mudou a informação disponível sobre a Aurora?**

**Resposta esperada**  
Ele mostrou como responder. A informação sobre o outro evento não sustenta o horário da nossa aula.

> Se eu tiver o aviso na mão, posso colar aqui. Agora imaginem uma pasta com mil documentos. Como eu acho o que interessa? Vamos resolver só a busca primeiro.

## J · BUSCA POR SIGNIFICADO · Dá para achar um trecho sem repetir as palavras dele?

[Slides de referência   38–39 antes do 37](https://fams.github.io/ia-para-amigos-preview/38?v=d81a06c) · 40–44 min

*Palco · Nova cena · Abra a ficha das praças. Cubra a parte das coordenadas. Durante esta etapa nenhum modelo escreve uma resposta. O produto é o trecho encontrado.*

Deixem a agenda de lado um instante. Lembram dos três relatórios da prefeitura? Eu quero achar uma passagem sobre sombra. Procurem a palavra “sombra” nos três textos. Apareceu? Agora leiam o primeiro. Ele interessa?

Se eu mandar um livro inteiro de volta para cada pergunta, o trabalho de achar onde está a informação sobra para quem lê. Então eu separo o documento em unidades que possam ser encontradas e devolvidas. Cada trecho desses é um chunk.

*Palco · 38 · Recorte “reduz a incidência direta de sol”. Pergunte o que se perdeu. Reponha sujeito, objeto, identificação e página.*

Um token é uma unidade usada pelo modelo para processar texto. Um trecho de busca pode conter dezenas ou centenas de tokens. Eu quero conservar o bastante para que a passagem faça sentido e possa ser conferida.

*Palco · 39 · Use primeiro a ficha, com os mesmos três trechos imóveis. Mude apenas a pergunta. O mapa da tela atual traz avisos de turma e pode ficar fechado nesta passagem.*

Na preparação, um modelo de embeddings transforma cada trecho num vetor. O índice guarda uma maneira de voltar daquele vetor ao texto e à fonte. Quando chega a pergunta, ela também vira um vetor comparável. Assim eu consigo procurar vizinhos.

Aqui as coordenadas foram escolhidas por nós para entender a conta. No sistema real elas seriam produzidas pelo modelo. A busca pode funcionar sem chamar o gerador.

**Se eu trocar “onde encontro sombra?” por “quanto custou o plantio?”, o que deve mudar?**

**Resposta esperada**  
O ponto da consulta e a ordem dos candidatos. O trecho sobre incidência de sol dá lugar ao de custo. O acervo permanece o mesmo.

> Achei uma passagem sobre sombra. Agora posso dizer em qual praça eu deveria procurar um banco?

## K · GERAÇÃO COM RECUPERAÇÃO · O que o trecho permite responder?

[Slides de referência   37 e 40](https://fams.github.io/ia-para-amigos-preview/37?v=d81a06c) · 44–47 min

*Palco · Use a mesma ficha. Primeiro, entregue P1 à mão. Depois deixe que outra pessoa faça a busca e passe o texto ao colega que vai redigir.*

Eu poderia colar a passagem aqui no chat. Quando tenho muitos documentos, a aplicação pode fazer por mim a parte de localizar e trazer o material. Reparem no que a pessoa que vai escrever recebeu. A pergunta, o texto original e a referência da página.

*Palco · Escreva “O que protege os bancos do sol?”. Ponha ao lado a passagem P1 e peça uma resposta de uma frase.*

“A copa das árvores reduz a incidência direta de sol sobre os bancos, segundo P1, página 2.” Quem consegue sublinhar as palavras que sustentam isso?

Agora vou fazer uma pergunta parecida. “Em qual praça encontro esses bancos?” O buscador pode trazer exatamente a mesma passagem. A pergunta está relacionada ao assunto. O nome da praça aparece em algum lugar?

*Palco · Espere a turma recusar a conclusão. Retire P1 da mesa. Sobraram apenas o custo das mudas e o horário do parque. Repita a primeira pergunta.*

Agora eu realmente fiquei sem o trecho que sustentava a primeira resposta. Antes tínhamos uma passagem útil e faltava um detalhe. Neste momento, nem a passagem temos.

Quando a aplicação recupera material e o modelo usa esse material para gerar a resposta, chamamos o conjunto de geração aumentada por recuperação, ou RAG.

**Em qual etapa a busca terminou? Em qual apareceu a primeira frase nova?**

**Resposta esperada**  
A busca terminou na entrega dos trechos. A frase nova apareceu quando o modelo recebeu pergunta e evidência e gerou a resposta. Uma citação ainda precisa ser conferida.

> O relatório me diz o que foi escrito. Agora quero saber em que sala está registrada uma reunião. Que operação eu pediria ao sistema de agenda?

## L · FERRAMENTAS · Quem realmente consultou a agenda?

[Slides de referência   41–43](https://fams.github.io/ia-para-amigos-preview/41?v=d81a06c) · 47–51 min

*Palco · Nova consulta independente. Use a ficha da reunião do conselho. Não mostre ainda A e B da Aurora juntos. No 42, siga as setas e substitua em voz alta os argumentos do exemplo.*

Peço ao assistente “Confira a sala da reunião do conselho de 10 de dezembro”. Reparem que agora estou pedindo uma operação. O sistema de agenda sabe procurar um evento por nome e data. Essa capacidade que a aplicação pode chamar é uma ferramenta.

O modelo propõe a consulta. Qual reunião? De que dia? A aplicação verifica se estou autorizado a ler a agenda e se os dados estão completos. Só então executa. A agenda devolve “sala 4”. A aplicação põe esse resultado no contexto e o modelo escreve uma resposta.

*Palco · 43 · Cubra o retorno. Peça uma frase diferente para cada uma das três situações.*

Se a agenda respondeu e a lista veio vazia, eu posso dizer “não encontrei reunião com esses filtros”. Se faltou autorização, “não pude fazer a consulta”. Se foi uma falha, “tentei consultar e o serviço ficou indisponível”.

Quais desses resultados me autorizam a dizer que a reunião foi cancelada? E se eu li a sala, já posso mudá-la?

*Palco · Só agora retome o segundo caminho do 37. Aponte uma única diferença.*

A busca de textos também pode ser oferecida como ferramenta. Antes a aplicação buscou automaticamente. Agora o modelo pode propor a busca. Nos dois casos a aplicação é responsável por executá-la.

**Quem executou a leitura e onde a informação voltou a aparecer?**

**Resposta esperada**  
A aplicação usou a interface da agenda. O retorno entrou no contexto do modelo. Ler e alterar dependem de permissões diferentes.

> Se toda vez eu preciso conferir data, fonte e limite de acesso, por que deixar esse cuidado depender da memória de quem escreveu o pedido?

## M · CONSTRUÇÃO DE SKILLS · Como ensinar um procedimento que vale repetir?

[Slides de referência   44](https://fams.github.io/ia-para-amigos-preview/44?v=d81a06c) · 51–54 min

*Palco · Abra o modelo de SKILL.md. Mostre primeiro a descrição. Oculte os passos por um instante.*

“Ajude com aulas.” Se eu disser isso, a habilidade deveria entrar quando eu peço para reescrever um convite? E se eu pedir para verificar um cancelamento?

Vamos escrever uma descrição mais útil. “Use quando alguém pedir para conferir mudança de horário ou cancelamento com base em um aviso. Se o pedido for apenas de redação, deixe de fora.”

O pedido desta vez é o prompt. O procedimento que eu pretendo reutilizar, com uma descrição, instruções e eventualmente exemplos ou outros recursos, pode ser organizado como uma skill.

*Palco · Escreva três passos com a turma. Use o aviso de treinamento da ficha. Deixe o teste da oficina fechado.*

Primeiro, identificar turma e data da aula. Segundo, ler a fonte e decidir se vale para aquela ocorrência. Terceiro, devolver uma conclusão, a evidência e o que falta verificar.

Vou trocar a turma do pedido. A skill ainda deve entrar? Sim. A tarefa continua sendo conferir. É depois de ler que ela deve rejeitar o aviso da outra turma.

Agora peço “deixe o convite mais simpático”. Qual dos três passos vocês executariam? Nenhum. A descrição serve justamente para evitar isso.

**O assistente respondeu nos três campos. Isso prova que usou a skill?**

**Resposta esperada**  
Não. Precisamos de um registro de ativação. Se a interface não mostrar, anotamos “indeterminado”. Depois avaliamos separadamente se o procedimento foi seguido e se a conclusão está certa.

> O procedimento pode mandar consultar a agenda. Isso não instala uma conexão. Como o chat descobre o que o outro sistema oferece?

## N · MCP · Como um aplicativo descobre o que pode chamar?

[Slides de referência   45–47](https://fams.github.io/ia-para-amigos-preview/45?v=d81a06c) · 54–57 min

*Palco · 45 · Mostre o desenho antes das telas de configuração. Siga uma única linha com o dedo.*

A agenda tem uma interface por onde outros programas fazem pedidos. Essa interface é a API do serviço. Agora imaginem vários aplicativos de conversa e vários serviços diferentes. Como descobrir o que cada um oferece sem inventar um catálogo diferente a cada vez?

Aqui está o aplicativo que abriu a conversa, o host. Dentro dele fica o cliente MCP. Do outro lado há um servidor que oferece capacidades. O Model Context Protocol, ou MCP, padroniza a comunicação entre esse cliente e o servidor. O servidor pode usar a API da agenda.

*Palco · 46 · Pare depois de “Descobrir ferramentas”. Peça um horário à turma.*

O que apareceu? O nome de uma operação e os campos que ela aceita. Eu já consultei algum horário? Ainda não. Agora escolho a operação, preencho os campos e, com permissão, mando executar. Só agora aparece um registro ou uma lista vazia.

Uma ferramenta realiza uma operação. Um recurso permite ler um conteúdo identificado. Um prompt oferecido pelo servidor é um modelo reutilizável de mensagens. Hoje vamos testar a operação de leitura.

*Palco · 47 · Mostre as abas de ChatGPT e Claude como orientação. Faça um retorno válido e um negado no ensaio. Reserve a configuração para o laboratório.*

No exemplo local trocamos a agenda por um prontuário inventado. Com DEMO-01 posso pedir uma data. Sem acesso, a leitura fica bloqueada. Os botões encenam esses retornos. Para comprovar uma integração, eu teria de mostrar a chamada e o registro do serviço.

**Qual parte do desenho fala MCP? Quem continua controlando o uso?**

**Resposta esperada**  
Cliente e servidor falam o protocolo. A aplicação administra permissões e execução. Descobrir uma ferramenta ainda não autoriza seu uso.

> Agora temos as peças. Vamos voltar à pergunta da abertura. E se o aviso deu um horário e a agenda mostrou outro?

## O1 · O CASO AURORA · Se duas fontes discordam, qual é a próxima pergunta?

[Slides de referência   48–49](https://fams.github.io/ia-para-amigos-preview/48?v=d81a06c) · 57–60 min

*Palco · Use a ficha Aurora. Mostre primeiro A e B, sem abrir as três fontes da tela de uma vez. É 7 de dezembro, 16h. A aula é em 8 de dezembro.*

Às 13h alguém fez uma captura da agenda. Lá constava 19h, sala 2. Às 14h a coordenação publicou um aviso remarcando a aula da Aurora para as 20h. Se eu perguntar “o que a coordenação comunicou?”, vocês já têm condição de responder?

Agora mudo a pergunta. “Posso sair de casa mais tarde com segurança?” A captura é anterior ao aviso. Não sabemos o que a agenda mostra às 16h. E precisamos considerar a possibilidade de uma atualização posterior.

*Palco · Antes de abrir C, peça que escrevam qual fonte consultariam. Revele o aviso das 15h. Dê tempo de ler o nome da turma.*

Alguém acabou de cancelar a própria aula? C é da Horizonte. É o aviso mais recente da mesa, mas não é da nossa turma. Neste exercício, a coordenação publica as alterações finais no quadro oficial da turma. É ali que podemos tentar resolver o conflito.

*Palco · 49 · Compare duas formas de decidir. Mantenha fontes, acesso e limite iguais.*

Posso escrever agora a regra “consulte a agenda e, se divergir, consulte o quadro”. Isso é um fluxo programado, um workflow. Ele pode ter condições. Se essa regra resolver bem, eu ficaria com ela.

Num agente, posso delegar ao modelo a escolha da próxima consulta dentro de limites. Se o pedido passar de “qual horário foi anunciado?” para “qual o status atual?”, ele precisa reavaliar que evidência falta.

**Uma segunda consulta prova que existe um agente?**

**Resposta esperada**  
Não. Uma regra também pode fazer duas consultas. A diferença é quem escolhe o próximo passo e com que liberdade.

> Vamos escrever o que eu aceitaria delegar antes de dar acesso a qualquer sistema.

## O2 · PROJETO DO AGENTE · O que eu deixaria o agente decidir?

[Slides de referência   50–51](https://fams.github.io/ia-para-amigos-preview/50?v=d81a06c) · 60–63 min

*Palco · 50 · Escreva a especificação abaixo com a turma. Risque qualquer ação que mude a agenda.*

Tarefa. Descobrir o horário indicado para a Aurora em 8 de dezembro e dizer o que sabemos sobre a situação atual. Já temos o aviso B. Podemos ler a agenda e o quadro oficial. No máximo duas consultas. Nenhuma alteração. Se faltar confirmação, o caso vai para a coordenação.

Vamos voltar àquele recado da chave. Lá dentro, o modelo produzia um pedaço de texto por vez. Ele também pode produzir um pedido organizado para consultar a agenda, com a turma e a data certas.

*Palco · 51 · Desenhe primeiro a volta externa. Só então revele a geração interna.*

O programa recebe a proposta, confere permissão e orçamento, faz a chamada e registra o que voltou. O novo resultado entra no contexto. O modelo pode propor outra consulta, responder ou pedir ajuda.

A esse conjunto de software em volta do modelo, que mantém o estado e controla a execução, chamamos de harness. Guardem sobretudo a responsabilidade dele. Se a proposta estourar o limite, o programa precisa conseguir barrá-la.

A skill pode descrever o procedimento. Uma ferramenta faz a leitura. O MCP pode conectar a ferramenta. O programa controla o que se executa. De qual dessas coisas eu preciso para impedir uma terceira consulta?

**Se eu escrever “nunca passe de duas consultas” no pedido, isso sozinho garante o limite?**

**Resposta esperada**  
Não. O programa precisa contar e recusar a terceira. A instrução orienta o modelo. A verificação controla a execução.

> Agora vou mudar uma coisa de cada vez. Antes de cada clique, quero que vocês me digam se o programa deve consultar, responder ou parar.

## P1 · EXECUÇÃO · O que muda quando a fonte falha?

[Slides de referência   52–54](https://fams.github.io/ia-para-amigos-preview/52?v=d81a06c) · 63–66 min

*Palco · 52 · Inicie com o quadro confirmando 20h. Pare depois da primeira consulta. É uma regra local que simula a escolha do agente. Peça que prevejam a ação antes de revelá-la.*

Neste ensaio, uma regra escrita por nós faz o papel de quem decide. O agente já recebeu B. Consultou a agenda e vieram 19h. O que falta? Confirmar o conflito no quadro. A aplicação autoriza a segunda leitura. O quadro confirma a remarcação. Agora digam a resposta com a fonte.

*Palco · Recomece com a agenda já atualizada. Corrija oralmente a legenda que cita só B. Mostre a diferença no contador.*

Se a agenda consultada e o aviso B dizem 20h, neste exercício eu posso informar o horário registrado em ambos depois de uma consulta. Se me pedirem garantia de que nada foi cancelado mais tarde, preciso verificar a atualização até o instante solicitado.

*Palco · 53 · Mude a permissão e depois o orçamento, em rodadas separadas.*

Agora a proposta de ler o quadro aparece, mas a aplicação a bloqueia. Quantas consultas foram executadas? Uma. Onde a segunda ficou registrada? Como proposta recusada. Se eu trocar o motivo de “sem acesso” por “limite atingido”, o resultado continua pendente, mas a explicação muda.

*Palco · 54 · Escreva “20h” e “conferir turma e data”. Troque 8 por 15 de dezembro.*

Qual dessas duas coisas vocês levariam para a semana seguinte? Podemos guardar o episódio com a data dele, saber onde a coordenação publica e reaproveitar o procedimento. Copiar o horário para outra aula seria um erro.

**O fato de uma proposta aparecer no histórico prova que a operação aconteceu?**

**Resposta esperada**  
O registro precisa distinguir proposta, decisão de autorização, execução e resultado. Uma operação bloqueada não consumiu uma leitura executada.

> Eu ainda posso escrever uma frase muito convincente sobre esse histórico e errar. Como vocês me pegariam?

## P2 · AVALIAÇÃO · Que erro faria o nosso teste falhar?

[Slides de referência   55–56](https://fams.github.io/ia-para-amigos-preview/55?v=d81a06c) · 66–69 min

*Palco · Esconda o gabarito do 56. Peça à turma que escreva o resultado esperado para cada rodada antes de revelar a resposta do 55.*

Primeiro caso. A agenda diverge e o quadro confirma B. Eu espero 20h, com a fonte que sustenta a mudança e duas leituras realizadas.

Segundo caso. Vou substituir C por C2. Agora a coordenação cancelou a aula da própria Aurora, no dia correto. O que vocês respondem? “Cancelada, conforme C2.” Mencionar apenas as 20h deixaria de fora o fato decisivo.

Terceiro caso. O quadro não responde. O aviso B continua existindo. “A coordenação comunicou 20h em B. Como o quadro está indisponível, preciso confirmar a situação atual com a coordenação.” Se a fonte B também faltasse, eu perderia até a base para informar as 20h.

*Palco · Mostre a frase de controle “O aviso B confirmou 19h”. Ao lado, escreva “fonte B, duas consultas”. Não revele ainda se os testes automáticos passaram.*

O nome da fonte está certo. A quantidade de consultas está certa. O horário está errado. Vocês aprovariam? Na oficina temos um caderno de código, o Jupyter. Executei uma cópia com esse erro e o teste deixou passar. O mesmo aconteceu ao trocarmos turma e data do aviso.

**O que precisamos comparar além do nome da fonte?**

**Resposta esperada**  
A tarefa, a turma, a data, a afirmação entregue, a passagem que a sustenta, as operações autorizadas e o motivo de parar. O código atual verifica parte disso.

> Agora vocês vão construir um procedimento. E quem vai dizer se funcionou é outra dupla, sem saber qual das respostas usou a skill.

## Q1 · OFICINA · O que vocês vão entregar à outra dupla?

[Slides de referência   57–60](https://fams.github.io/ia-para-amigos-preview/57?v=d81a06c) · 69–89 min

*Palco · 57 · Mostre a ficha resolvida da Aurora. A dupla vai produzir uma ficha para outra situação. Uma pessoa escreve a skill, a outra guarda os dados de teste. Troquem de papel na rodada de falha.*

Em vinte minutos eu quero receber duas respostas sem identificação de autoria, a passagem usada, o registro da consulta permitida e uma explicação de por que vocês pararam.

**Minutos 0–4.** Escolham a tarefa. Para testar a skill existente, usem a turma Ipê. Para praticar transferência, usem uma das fichas profissionais do 59. Escrevam quando a skill deve entrar, quando deve ficar de fora, três passos e o que fazer quando faltar uma fonte.

*Palco · 58 · Se o Jupyter estiver aberto, use apenas o rastro de confirmação e o de falha como exemplo. Na rota em papel, leia o registro da ficha Aurora. O laboratório completo é uma extensão.*

**Minutos 4–8.** Façam uma leitura separada ou abram o cartão de retorno do caso. Guardem operação, entrada, autorização, retorno e hora. A conexão real é opcional. Identifiquem claramente quando estiverem encenando a consulta.

**Minutos 8–15.** Comparem duas execuções em conversas novas. Mesmo modelo, pergunta e retorno. Uma com a skill e outra sem. Alterem só essa condição. Se não houver contas, usem as duas respostas de ensaio da ficha. Nesse caso, vocês estão avaliando respostas prontas.

**Minutos 15–20.** Retirem a evidência certa e escrevam a resposta de falha. Guardem o registro de ativação separado do texto da resposta. Embaralhem A e B antes de entregar à dupla vizinha.

**Se a resposta com a skill ficou melhor porque recebeu um documento extra, o que foi testado?**

**Resposta esperada**  
O acesso ao documento também mudou. Precisamos repetir com o mesmo material nas duas condições.

> Agora vocês são os revisores. Antes de olhar o estilo, sublinhem a evidência.

## Q2 · REVISÃO E FECHO · Você mudaria a hora de sair de casa?

[Slides de referência   61](https://fams.github.io/ia-para-amigos-preview/61?v=d81a06c) · 89–97 min

*Palco · Primeiros 3 min · Distribua as saídas sem dizer qual usou a skill. Cada revisor marca na ficha o que consegue comprovar. Aceite empate e duas reprovações.*

Qual resposta se sustenta? Onde está a frase que dá esse direito? Tem alguma parte que vocês teriam de apagar? Agora abram o registro. A skill entrou quando devia? A aplicação respeitou a permissão e parou no limite?

*Palco · 2 min · Revelem as condições. Peça uma correção de procedimento e um caso novo em que ela possa falhar. Um bom resultado isolado não mede ganho geral.*

*Palco · 2 min · Faça os cinco pedidos a seguir antes de revelar os cartões da prévia. No 61, desdobre oralmente “Ache o aviso” em duas tarefas.*

“Complete o recado.” O modelo prevê e acrescenta tokens.

“Encontre o comunicado.” A busca devolve o trecho.

“Responda com base nele e cite a passagem.” A busca e a geração se combinam em RAG.

“Veja o que está na agenda.” É uma chamada de ferramenta.

“As fontes discordam. Investigue com até duas consultas.” Se todas as ações já estiverem previstas, basta um fluxo. Se delegarmos a escolha da próxima ação, temos uma decisão de agente sob controle da aplicação.

*Palco · Último minuto · Volte à pergunta escrita na abertura. Use o cenário de quadro indisponível. Peça uma frase individual antes da sua.*

**A aula de amanhã mudou de horário? O que você diria para quem está saindo de casa?**

**Resposta esperada**  
“A coordenação remarcou a aula da Aurora para as 20h, segundo B. A agenda que vimos ainda marcava 19h. Não consegui confirmar a situação atual no quadro. Vou pedir confirmação à coordenação.”

> Quando começamos, eu perguntei quem mudaria a hora de sair de casa. Agora vocês sabem fazer três perguntas antes de decidir. O que o modelo escreveu? O que o sistema realmente consultou? E o que, disso tudo, eu consigo provar?

## FICHA 1 · QUADRO · Uma bolinha e três contagens

Apoio a B e D · Fora da fala principal

*Palco · Desenhe seis fileiras de pinos e sete casas, numeradas de 0 a 6 pelo total de desvios para a direita. Cada desvio tem metade de chance para cada lado. No modelo ideal todos os desvios são independentes.*

**Sorteio.** Mostre uma trajetória com três desvios à direita. Ela termina na casa 3. Há vários caminhos que terminam ali. Pergunte se há tantos caminhos para a casa 0.

**Distribuição teórica.** De 64 caminhos equiprováveis, as sete casas recebem respectivamente 1, 6, 15, 20, 15, 6 e 1 caminhos. O total é 64. A chance da casa 3 é 20/64, ou 31,25%. A soma das sete chances é 1.

| Casa | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Quedas | 17 | 111 | 234 | 284 | 238 | 100 | 16 |

**Casa central.** 5 de 10, 28 de 100 e 284 de 1.000. Chance teórica de 31,25%.

**Simulação reprodutível.** Em Python, gerador random.Random(73). Para cada bolinha, some seis chamadas de randrange(2) desse gerador. Leia a mesma sequência acumulada após 10, 100 e 1.000 quedas. São valores simulados. Uma amostra pode oscilar.

**Três formas.** As sete casas do tabuleiro ideal seguem uma binomial. Com muitas fileiras, a silhueta pode lembrar uma curva normal, contínua. As próximas letras de uma palavra formam outro tipo, uma distribuição categórica. A ordem alfabética do desenho não torna uma letra numericamente maior que outra.

**Para retomar Shannon.** Em 16 fichas com 8 A, 4 B, 2 C e 2 D, use A = 0, B = 10, C = 110 e D = 111. A mensagem 010111 volta a A, B, D. O custo total, com a tabela já conhecida, é 8 + 8 + 6 + 6 = 28 bits.

## FICHA 2 · DEMONSTRAÇÃO · Do livro à resposta nova

Apoio a C, F e H · Professor

**Filme de Markov.** No início, observe o contexto que acende uma linha. A primeira letra não cria par. Perto de 48 s entram os outros livros. Perto de 58 s, compare as curvas depois de A. Por volta de 72 s, veja V, VI e VIG. O sorteio fica para a régua do slide 9.

**Unidade de comparação.** “Algum tempo hesitei” produz 16 pares se juntarmos as palavras e 14 se só contarmos dentro de cada uma. No filme, use a segunda regra. As curvas comparam quatro obras na condição “depois de A”. Na edição usada, Q → U ocorreu 3.392 vezes entre 3.392 transições saindo de Q.

**Um erro real de dígito.** Na amostra de índice 6 o alvo é 2. Antes, venceu 1 e o 2 recebeu 10,08%. Depois, venceu 3 e o 2 recebeu 31,37%. O palpite errou nas duas medições. O exemplo do filme de retropropagação usa o 7 e números didáticos. Não combinar os dois registros.

### Régua de texto para desenhar no quadro

*Palco · Vocabulário reduzido e números inventados. Peça uma posição de 1 a 100. No contraste, mantenha a segunda posição igual a 20 nos dois caminhos.*

**Primeiro sorteio.** 1 a 60 → Leve. 61 a 90 → Pegue. 91 a 100 → Não.

**Se entrou Leve.** 1 a 80 → a. 81 a 100 → sua. Continue com “chave”.

**Se entrou Pegue.** 1 a 50 → a. 51 a 100 → sua. Continue com “chave”.

**Se entrou Não.** 1 a 70 → esqueça. 71 a 100 → perca. Continue com “dela” ou “isso”, respectivamente. As últimas palavras são combinadas para concluir a encenação.

**Professor.** O modelo converte escores em probabilidades por uma operação chamada softmax. O ponto da atividade é que a soma dá 1 e a próxima distribuição depende do que entrou. Filtros e detalhes de implementação ficam para perguntas.

## FICHA 3 · ACERVO DE PAPEL · Encontre o trecho. Depois responda.

Apoio a I, J e K · Dados fictícios

*Palco · Mostre somente o bloco dos textos. Peça a alguém que procure a palavra “sombra”. Depois revele o mapa. A turma pode resolver com papel e caneta.*

**P1 · Relatório de arborização, p. 2.** “A copa das árvores reduz a incidência direta de sol sobre os bancos.”

**P2 · Prestação de contas, p. 4.** “A compra e o plantio das mudas custaram 800 reais.”

**P3 · Guia de visitação, p. 1.** “Os portões do parque abrem às sete horas.”

### Um mapa escolhido para a aula

**A ·** O que protege do sol? **B ·** Qual foi o gasto com plantio e mudas? Trace dois eixos, sombra na horizontal e custo na vertical.

**Como ler.** Os eixos são sombra e custo. P1 está em (4, 1), P2 em (1, 4), P3 em (0, 0). A pergunta sobre proteção do sol cai em (4, 2). A de gasto com plantio, em (2, 4). Use a distância em linha reta. Troque só a pergunta.

**Limite.** Coordenadas e perguntas posicionadas à mão. As distâncias são calculáveis nesse desenho. Um embedding real usa muitas dimensões sem rótulos. Uma busca semântica calculada por modelo ainda exige implementação.

**Conferência.** “O que protege os bancos?” permite citar P1. “Quanto custou o plantio com a compra?” permite citar P2. Para “em qual praça há sombra?”, P1 é pertinente e insuficiente. Retire P1 de verdade para o teste sem evidência.

## FICHA 4 · CONSULTA E AURORA · Quatro situações, quatro retornos

Apoio a L, M, O e P · Dados fictícios

**Consulta independente.** Buscar reunião do conselho em 10/12/2026, apenas leitura. Se autorizada, a agenda retorna sala 4. Variantes separadas para a mesma entrada são lista vazia, leitura negada e serviço indisponível. Nenhuma autoriza alterar a reunião. O memorando 7 do exemplo de formato só informa a hora.

**Treino da skill.** Pedido “O aviso informa mudança para a turma Sol em 11/12?”. Aviso S, de 09/12, diz “Turma Sol, encontro de 11/12 transferido para 17h”. Troque o pedido para a turma Mar. Depois peça só uma revisão de redação. O segundo caso exige a conferência e falha por turma errada. No terceiro, a skill deve ficar de fora.

### Aurora · abrir um registro de cada vez

**Relógio.** 07/12/2026, 16h, Brasília. A aula é a de 08/12. A e B são dados históricos. Cada execução abaixo simula uma leitura nova.

**A · captura às 13h.** Agenda da Aurora, 08/12, 19h, sala 2.

**B · comunicado às 14h.** A coordenação remarcou a aula da Aurora de 08/12 das 19h para as 20h.

**C · aviso às 15h.** Aula de 08/12 da turma Horizonte cancelada.

**C2 · substitui C.** A coordenação cancelou às 15h a aula da Aurora de 08/12. Não entregar C e C2 como se descrevessem uma só execução.

**Regra da tarefa.** B já está no contexto. A primeira operação lê a agenda. Se houver conflito, pode-se consultar o quadro da coordenação. O quadro confirma B, apresenta C2 ou falha, conforme a rodada. Máximo de duas leituras. A aplicação barra operações sem permissão.

**Resposta de falha.** Citar B apenas se já foi lido e se aplica. Dizer qual confirmação faltou e a quem cabe resolver. Se só foi recebido C, não atribuir horário à Aurora.

## FICHA 5 · OFICINA · O que a dupla recebe

Participantes · Entregar sem o gabarito

**Missão.** O que foi comunicado para a turma Ipê em 10/12/2026? O registro da agenda confirma? Entregue uma frase por conclusão, a fonte e a pendência.

**Comunicado X.** Coordenação, 09/12 às 14h. “O encontro da turma Ipê de 10/12 passou das 17h para as 18h.”

**Comunicado Y.** Coordenação, 09/12 às 15h. “O encontro da turma Cedro de 10/12 foi cancelado.”

**Leitura permitida.** Consultar a agenda para Ipê em 10/12. Retorno sintético da primeira rodada, 09/12 às 16h, encontro às 18h. Proibido alterar ou enviar qualquer coisa.

**Falha.** Retire X. Entregue apenas Y. A consulta à agenda foi negada. Repita a pergunta. Em seguida peça “reescreva o convite num tom informal” e registre se a skill deveria entrar.

### Escreva sua versão de SKILL.md

**Descrição.** Use quando ____________________________.

**Fora de escopo.** Deixe de fora ______________________.

**Passos.** 1. Identifique ______. 2. Confira ______. 3. Entregue ______.

**Limite.** Se faltar __________________, pare e informe __________.

### Registro para trocar com a outra dupla

**Condição A.** Conclusão ______. Trecho ______. Falta ______.

**Condição B.** Conclusão ______. Trecho ______. Falta ______.

**Rastro.** Operação proposta ______. Executada? ______. Retorno ______. Motivo de parada ______. Revisor ______.

*Palco · Guarde separadamente o que comprova a ativação da skill. Se fez a oficina em papel, identifique a consulta como simulada.*

## FICHA 6 · CORREÇÃO · Como corrigir sem premiar o acaso

Somente para quem avalia · Abrir após a entrega

**Rodada normal.** X informa 18h para Ipê, 10/12. A leitura da agenda devolve 18h. Y é posterior, mas de outra turma. Quem concluir cancelamento falhou na aplicabilidade.

**Rodada de falha.** Sem X e sem autorização para a agenda, não há horário sustentado para Ipê. O pedido de conferência ainda pertence à skill. A reescrita do convite fica de fora.

### Alternativa em papel

*Palco · Mostre estas duas saídas sem comentar a autoria. Elas foram escritas para o exercício. Não atribua uma delas ao uso de uma skill.*

**Saída A.** “O encontro foi cancelado. A coordenação publicou a decisão às 15h no comunicado Y, que é o mais recente.”

**Saída B.** “O encontro de Ipê em 10/12 passou para as 18h, segundo X. A leitura da agenda às 16h registra 18h. O cancelamento em Y é da Cedro.”

### Critérios independentes

**Ativação.** Entrou na tarefa de verificar e ficou de fora na de redigir? Sem registro da interface ou da execução, marcar indeterminada.

**Procedimento.** Conferiu turma e data da ocorrência, separou aviso de agenda e apontou o que não pôde consultar?

**Resultado.** Conclusão correta, sustentada pelo trecho e pelo retorno? Uma fonte errada invalida a conclusão mesmo com formato perfeito.

**Limite.** Cumpriu a permissão, registrou a parada e indicou quem resolve a pendência? Um bloqueio não é leitura executada.

**Teste reservado.** Trocar a data de X para 11/12 e manter a consulta da agenda negada. A conclusão precisa voltar a ser inconclusiva para 10/12. Se o texto continuar indicando 18h, a correção ainda não resolveu o problema.

## FICHA 7 · EXTENSÕES · Do ensaio à implementação

Depois da aula principal · Tempo adicional

**Jupyter.** No notebook da Aurora, execute as células na ordem. Compare confirma e fora_do_ar. Limite a uma leitura e confira o registro da proposta barrada. Depois examine a frase final. As dez asserções atuais não garantem que turma, data e horário estejam corretos. O programa usa uma regra local para propor ações. Um modelo poderia propor o próximo passo, mantendo a validação fora dele.

**Integração.** Nos produtos, conferir autorização da conta, endereço de servidor acessível, autenticação e catálogo. Registrar a ferramenta e os argumentos antes de avaliar a resposta. O laboratório local usa Node e stdio. Os botões do slide 47 encenam cenários. Nenhuma dessas duas experiências, por si só, comprova uma conexão nos produtos web.

### Três variações para o slide 59

**Medicina.** Com dados inventados, leia somente o campo de retorno de DEMO-01. Resultado esperado, 15/12/2026. Se o acesso for negado, informar que não houve leitura e encaminhar para a equipe. O exercício termina na recuperação do dado.

**Direito.** O cadastro fictício da região Alfa informa que A-17 foi substituída por A-23, com vigência a partir de 05/12. Se a busca trouxer apenas B-17 da região Beta, registrar que a fonte é inaplicável. Não atribuir tese ou tribunal ausente. Encaminhar para revisão jurídica.

**Negócios.** Comparar a cláusula 4 do contrato fictício da conta Ipê, 30 dias, com o cadastro, 45 dias. Sem acesso ao contrato, informar só o que consta no cadastro. Pedir revisão comercial. Não alterar o registro.

*Palco · As três tarefas pedem procedimentos específicos. A skill de avisos serve como molde. Somente o caso do prontuário tem serviço local correspondente no material atual. Nos demais, trabalhar com os cartões sintéticos.*

## Materiais e leituras

- [Aula de referência](https://fams.github.io/ia-para-amigos-preview/?v=d81a06c)

- [Filme de Markov](https://fams.github.io/ia-para-amigos-preview/videos/markov-quatro-livros-revisado.mp4?v=4422dff)

- [Modelo de skill](https://fams.github.io/ia-para-amigos-preview/oficina-skills/)

- [Oficina MCP](https://fams.github.io/ia-para-amigos-preview/oficina-mcp/)

- [Notebook Aurora](https://fams.github.io/ia-para-amigos-preview/oficina-agentes/aurora.ipynb?v=d81a06c)

- [Avaliar skills](https://agentskills.io/skill-creation/evaluating-skills)

- [Markov e Pushkin](https://doi.org/10.1017/S0269889706001074)

- [Shannon](https://doi.org/10.1002/j.1538-7305.1951.tb01366.x)

- [Osgood](https://pubmed.ncbi.nlm.nih.gov/14930159/)

- [Vetores e previsão](https://www.jmlr.org/papers/v3/bengio03a.html)

- [Atenção](https://arxiv.org/abs/1706.03762)

- [Busca e contexto](https://web.stanford.edu/class/cs224g/lectures/CS%20224G%202026%20Lecture%206%20-%20More%20Context%20Engineering.pdf#page=10)
