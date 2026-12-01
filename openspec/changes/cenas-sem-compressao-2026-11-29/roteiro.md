# IA para amigos | Roteiro de revisão, cena por cena

**Para decidir antes de fazer slides.** Texto de apresentação e mapa de cobertura. Base: prévia de 47 telas, versão 6389545. Os códigos são de roteiro, não novos números no Pages. Uma cena pode ser um slide, uma revelação em sequência ou uma demo em tela cheia. Não se conta como entregue uma cena que só aparece no título, nas notas ou no texto alternativo.

**O que a turma deve conseguir fazer:** explicar por que um LLM consegue produzir texto plausível; reconhecer quando a resposta precisa de uma fonte ou de acesso a um sistema; distinguir chat, RAG, ferramenta, MCP, workflow e agente; dizer o que verificaria antes de confiar ou deixar executar.

## I. Primeira metade: base protegida, sem reescrever por tabela

Use as cenas abaixo para conferir continuidade. Não substitua a apresentação ou a mídia existente para encaixar o roteiro novo. O que está marcado como recuperação é proposta de roteiro, não edição autorizada.

| Prévia | O que precisa permanecer visível | Observação de cobertura |
|---|---|---|
| 1–3 | Definição de IA → recomendação do streaming → teclado com “Vou chegar mais…” e dois finais. | Streaming e teclado já existiam na prévia anterior. Preservar textos, exemplo, imagem de abertura recuperada e visual do teclado. |
| 4 | A turma compara “Para escapar da chuva” e “Para entrar em casa” antes de completar o mesmo “ele abriu o ___”. Depois, reduza a pergunta de palavra para letra. | **Recuperar o exemplo concreto** em uma futura edição validada. O texto atual explica dependência sem deixar a turma descobri-la. Não acrescente outra introdução. |
| 5–6 | Retrato creditado de Markov; debate sobre independência; barras de vogais/consoantes em Púchkin, com denominadores próprios. | Não afirmar que dependência garante a lei dos grandes números. Ordem original versus embaralhada pode ser revelação oral, sem substituir o experimento. |
| 7–10 | Brás Cubas, folha de rosto, contagem incremental, vídeo original, Q→U, distribuição final, régua e sorteio, comprimentos sorteados e contraste digrama/trigrama. | Fixar MP4 aprovado do slide 8 (162,4 s; SHA-256 0d67e869b77e4ac8372d486ce7a97d3df791a8d533cbe39970b523126cfebf4e). Contagem começa em zero; sem observações não há distribuição estimada. Trigrama no slide, não no filme. Não recolocar Monte Carlo. |
| 11–13 | Palpite com e sem contexto → surpresa → códigos curtos e longos que ainda permitem recuperar a mensagem. | Previsibilidade não é compressão. Manter Shannon, retrato e notas do professor. |
| 14–16 | Regras versus padrões aprendidos; neurônio canônico e limiar; Flappy embutido, início aleatório e edição manual. | Não trocar o jogo. Alterar um peso por vez, mantendo a cena para comparar a decisão. |
| 17–23 | Mudar pesos à mão não escala; pixels → camada oculta → saídas 0–9; previsão → perda → gradiente → passo do otimizador → treino e teste. | Preservar diagrama, Manim e notebook. Mostrar erro real do conjunto de teste; não reduzir o aprendizado à animação. Backprop calcula gradientes; o otimizador atualiza os pesos. |
| 24–27 | Do dígito à frase; tokens e vetores; RNN carrega estado, mas pode perder pistas distantes; Transformer histórico e comparação causal Q/K/V. | Figura original de Vaswani é encoder–decoder. **Separação ainda não cumprida:** a figura histórica e o desenho de Q/K/V hoje dividem a tela 27. Planejar duas revelações ou cenas, sem impor nova numeração. Repetir a mesma frase nas duas. |
| 28–31 | Placar → softmax → sorteio opcionalmente filtrado → token que volta ao contexto; preparar a distinção entre pesos e contexto e entre plausibilidade e fato. | Se mostrar filtros, com 42/24/18/9/7, top-k=3 conserva três; top-p=90% isoladamente conserva quatro. KV cache nas notas, não no lugar da explicação de Q/K/V. |
| 32–34 | Pré-treino: próximo token observado. SFT: exemplo de resposta desejada. RL: sinal de resultado que favorece tentativas; separar treino do uso com ferramentas. | O caso de artigos sobre praças serve ao bloco de treino, não ao catálogo da agenda. A frase de passagem é: “O modelo aprendeu a responder; de onde virá o dado da tarefa de hoje?” |

## II. Cenário de uso, com material estável

O relógio da demonstração é 07/12/2026, 16h, fuso de Brasília. A turma do usuário é **Aurora**; “amanhã” é **terça, 08/12/2026**. Todos os dados são sintéticos. Este cenário substitui, no roteiro de revisão, a mistura de datas e localidades que se acumulou nas simulações; não é uma alteração no aviso publicado.

- **A · Agenda Aurora**, captura às 13h: aula de 08/12, 19h, sala 2. É um registro do calendário, não uma garantia de vigência.
- **B · Aviso da coordenação**, 14h: turma Aurora, 08/12, aula remarcada das 19h para as 20h.
- **C · Aviso da coordenação**, 15h: turma **Horizonte**, 08/12, aula cancelada. É a pista parecida que precisa ser rejeitada.
- **C2 · Variante de teste**, substitui C: cancelamento para **Aurora**, mesma ocorrência, da coordenação.
- **D · Variante de indisponibilidade**: a coordenação indica que pode existir atualização posterior, mas o quadro oficial retorna erro. O último horário confirmado é 20h; o status atual não pôde ser verificado.

Todos os visuais devem reutilizar exatamente esses cartões, com turma, data, hora da fonte e origem. Na demonstração padrão, A mostra 19h e B sustenta 20h; C não muda o resultado. Rodar C2 e D como variantes separadas, nunca como fatos simultâneos na resposta.


## III. Da conversa à evidência

### USO-01 · Abra o chat (prévia 35: prática oral, sem a cena ao vivo)
**Fala.** “Um chat é uma conversa com a aplicação. Eu faço um pedido; ela envia ao modelo as instruções e o contexto que escolheu, incluindo o histórico pertinente. Pergunto: ‘A aula de amanhã mudou de horário?’. O que vocês esperam que ele consulte antes de responder?”
**Faça.** Abra a conversa de demonstração, com um turno anterior que identifica Aurora. Mostre a pergunta sem aviso nem acesso à agenda. Não dependa de o chat errar ao vivo: tenha um cartão de resposta plausível sem fonte e outro que admite a lacuna, ambos identificados como exemplos.
**Cheque.** A turma diz de onde veio “Aurora” e por que esse detalhe não resolve o horário.

### USO-02 · Compare uma instrução com um exemplo (35: condensado)
**Fala.** “Se eu der um exemplo de como quero receber a resposta, o formato pode melhorar sem que o chat saiba mais sobre a aula.”
**Faça.** Revele o pedido nu e depois um único exemplo de outro evento, com campos “resposta, fonte, lacuna”. Mostre o one-shot sem inserir as 20h na conversa. Em seguida peça passos verificáveis: “diga que fonte usou, o que ela sustenta e o que ficou sem confirmar”.
**Cheque.** Uma justificativa verificável não é acesso à cadeia privada de raciocínio, nem prova de que todo passo alegado ocorreu. É possível ter formato ótimo e não ter a evidência.

### RAG-01 · Passe um aviso pela mão (36–37: aparece contexto, falta explicitar a escala)
**Fala.** “Aqui está o aviso que o modelo não tinha. Se eu colo apenas o aviso da Aurora, já dá para responder. Se tenho mil avisos, por que mandaria todos?”
**Faça.** Mostre B como página de demonstração. Entregue o mesmo documento como cartão de texto ao chat. Tenha ao lado uma pilha de avisos. Mostre “20h, conforme B”. Diferencie anexar um documento à mão de recuperar automaticamente trechos antes da geração.
**Cheque.** A turma aponta o que entrou no contexto e o que não mudou nos pesos. A descoberta é: não procure mais texto; procure o texto certo.

### RAG-02 · De uma página a trechos completos (37: controles dividem espaço com as outras etapas)
**Fala.** “Se eu corto logo depois de ‘a aula foi remarcada’, perco para quem e para quando. Um bom trecho carrega a informação junto com o contexto que a torna utilizável.”
**Faça.** Com papel ou animação, parta a mesma página de duas formas: corte por tamanho que perde o cabeçalho; corte por seção que preserva turma, ocorrência, texto e metadados da fonte. Mostre que sobreposição ou repetição de metadados é outra solução possível, não uma regra universal.
**Cheque.** Antes de revelar a resposta, peça que alguém aponte qual cartão pode ser citado e qual seria perigoso citar.

### RAG-03 · Faça o mapa aparecer (37: ainda não é uma busca acompanhada passo a passo)
**Fala.** “O embedding de busca ajuda a achar material que ainda não entrou no chat. Cada trecho recebe um vetor. A pergunta também recebe um vetor, comparável nesse mesmo espaço. A posição no desenho é uma ilustração, não uma medição.”
**Faça.** Use uma animação limpa: páginas → cartões → pontos; depois a consulta vira outro ponto. B e C aparecem próximos pelo vocabulário semelhante. Revele etiquetas de turma e data. Se mencionar busca híbrida, mostre “Aurora” como pista literal e o mapa como pista semântica, sem transformar o slide numa aula de algoritmos.
**Cheque.** “O vizinho mais próximo prova a resposta?” Não. C fala de outra turma. Diferencie esse embedding do vetor de entrada do Transformer: lá ele representa um token que já entrou; aqui ele ajuda a achar um trecho ainda fora do contexto.

### RAG-04 · Volte do ponto à evidência (37: falta uma cena de conferência)
**Fala.** “O modelo não recebe o pontinho como prova. Recebe o texto recuperado e sua procedência. A turma Horizonte não cancela a aula da Aurora.”
**Faça.** Abra B e C lado a lado. Compare turma, ocorrência, autoria e hora; retire C. Passe só o trecho sustentado para o contexto. Mostre: “O aviso B remarcou a aula da Aurora para 20h.” Depois faça uma busca que não encontra fonte aplicável e mostre a saída sem resposta conclusiva.
**Cheque.** A turma precisa distinguir “não encontrei evidência” de “encontrei evidência de que não aconteceu”. O link deve abrir a própria fonte citada; Markdown não é PDF e não tem página inventada.

## IV. Da evidência à ferramenta

### TOOL-01 · O aviso não é a agenda (38: cenário existe, mas a distinção passa rápido)
**Fala.** “O aviso diz o que foi comunicado. A agenda é outro sistema: consigo consultá-la agora? Posso ler sem ter autorização para mudar nada?”
**Faça.** Mostre o texto B de um lado e uma agenda fictícia do outro. Use um conector previamente preparado em conta/calendário de teste ou simulação local claramente marcada. Confira o escopo antes de consultar e revele A: 19h, sala 2.
**Cheque.** Qual fato veio do documento e qual veio do sistema? O resultado diferente não autoriza atualização. Não atribuir MCP a um conector pronto sem verificar como ele funciona.

### TOOL-02 · Assista a uma chamada inteira (38: as etapas foram comprimidas num diagrama)
**Fala.** “O modelo propõe a chamada. A aplicação decide se ela é permitida e executa. O resultado volta como contexto. Só então o modelo responde ou escolhe o próximo passo.”
**Faça.** Revele uma seta de cada vez: pedido → proposta de chamada com turma e ocorrência → validação e execução pelo aplicativo → resultado com status, fonte e hora → observação do modelo. Use a mesma chamada em todos os desenhos. Marque os papéis com cores e rótulos, não só com cores.
**Cheque.** Peça para alguém marcar quem executou e onde o resultado retornou. O LLM pode escrever sem ferramentas; o dado atual da agenda exige acesso.

### TOOL-03 · Repita com permissão negada, erro e resultado vazio (38: limites apenas citados)
**Fala.** “Essas três respostas não dizem a mesma coisa. Sem acesso, não consultei. Se o sistema falhou, não sei. Se a consulta autorizada retornou vazia, não achei ocorrência naquela fonte e naqueles filtros.”
**Faça.** Reapresente a chamada e altere só o retorno. Mostre ainda “quer que eu mude o horário?” como fronteira entre ler e escrever; não execute efeito externo.
**Cheque.** A turma formula uma frase diferente para cada retorno e diz o que teria de ser confirmado antes de uma escrita.

### SKILL-01 · Passe do prompt ao procedimento (38: aparece comprimido junto de tools)
**Fala.** “O prompt é o pedido desta vez. O que vale reaproveitar é o método: confirmar turma e data, ler o aviso aplicável, citar a fonte e falar da lacuna. Uma skill pode empacotar instruções, exemplos e recursos, não é só uma frase salva.”
**Faça.** Mostre o conector pronto antes da construção. Transforme o texto livre em uma pequena ficha de procedimento. Reaplique a ficha a um aviso de outra turma: os dados mudam, o procedimento não.
**Cheque.** Não salvar dados sensíveis na skill nem confundir instrução reutilizável com autorização para chamar ferramentas.

## V. Da ferramenta à conexão e à oficina

### MCP-01 · Desenhe o que está conectado (39: as caixas existem, mas dividem a tela com a demo)
**Fala.** “Já usamos uma ferramenta. O novo problema é conectá-la a uma aplicação que não tem integração pronta. MCP padroniza essa conversa; não substitui o serviço, a ferramenta nem RAG.”
**Faça.** Desenhe pessoa → host (aplicação) → cliente MCP ⇄ servidor MCP ⇄ sistema. Marque onde ficam os dados e onde o aplicativo controla a chamada. Deixe tools, resources e prompts como segunda revelação: capacidade chamável, dados identificáveis e modelo de interação, respectivamente.
**Cheque.** A turma aponta quem armazena a agenda e quem a consulta. Nem toda API é MCP; nem todo conector é MCP.

### MCP-02 · Veja descobrir, chamar e voltar (39: a demo publicada mistura praças e agenda)
**Fala.** “Primeiro descubro o que o servidor oferece. Depois escolho uma ferramenta permitida; passo os dados e vejo voltar resultado ou erro. O protocolo não faz o resultado virar verdadeiro.”
**Faça.** Use catálogo fictício da agenda: descoberta → descrição de `consultar_agenda` → entrada Aurora/08-12 → saída encontrada. No segundo ensaio, mude para consulta sem correspondência. Não injete fatos da agenda no estado vazio. A simulação offline é reserva explícita, não prova de conexão real.
**Cheque.** A turma acompanha que etapa retornou o quê; nenhuma ficha deve aparecer no teste sem correspondência.

### MCP-03 · Construa uma consulta de prontuário fictício (39: oficina anterior não foi materializada)
**Fala.** “Vamos trocar só o serviço. O padrão de conexão fica; a API agora retorna um campo de um prontuário inventado. Primeiro peçam uma leitura, não um diagnóstico.”
**Faça.** Mostre a REST de teste com um ID inventado, descreva entradas/saídas e aplique a skill de construção de MCP. Inspecione o catálogo antes de chamar. Ensaie um ID válido, um inexistente e uma consulta fora do escopo. Use dados sintéticos, sem rede clínica e sem escrita; se a oficina não estiver pronta, mostre o contrato, mas diga que foi apenas demonstração.
**Cheque.** O ID válido devolve o campo correto; inexistência e falta de permissão são distintas; nenhuma alteração é feita. Grafos ficam depois desse arco, como extensão, não como pré-requisito.


## VI. Da chamada ao agente, sem salto

### AG-01 · Ponha a divergência na mesa (40–41: existe em cartões, falta a encenação)
**Fala.** “Voltaram duas fontes: a agenda, às 19h, e o aviso da coordenação, às 20h. Não são duas respostas do mesmo sistema. O que falta descobrir antes de dizer se a aula vai acontecer?”
**Faça.** Mostre A e B com origem e hora. Não mostre C até a turma escolher a próxima consulta. Quando C voltar, compare as turmas. Peça uma resposta curta que cite B e não confunda Horizonte com Aurora.
**Cheque.** O próximo passo deve reduzir uma incerteza específica. Consultar mais por consultar não melhora a resposta.

### AG-02 · Compare workflow e agente com as mesmas ferramentas (40: diferença em dois cartões)
**Fala.** “No workflow, nós definimos antes as etapas e as condições. No agente, dentro das regras, o modelo também pode escolher o próximo passo com base no que voltou. Isso não faz dele a melhor opção em todo caso.”
**Faça.** Desenhe os dois caminhos, lado a lado. Dê a ambos a mesma agenda, o mesmo quadro de avisos, a mesma regra de autoridade e até três consultas. Rode um caso simples em que os dois acertam e um caso que exige escolher como verificar uma lacuna. O workflow pode ter ramificações bem programadas.
**Cheque.** A turma escolhe a solução mais simples que dá conta de cada caso. Não faça o workflow perder de propósito só para justificar o agente.

### AG-03 · Mostre os dois loops e o harness (41 e 43: peças ainda dispersas)
**Fala.** “Por dentro, o modelo prevê e acrescenta um token. Por fora, a aplicação recebe uma proposta, controla a ferramenta e devolve o resultado para uma nova decisão. É esse programa ao redor que chamamos de harness.”
**Faça.** Comece no loop externo e abra o interno depois. No desenho do harness, marque quem guarda o objetivo e o estado, quem valida permissões e chamadas, e quem aplica orçamento, registros e parada. Faça a turma seguir uma volta completa com um resultado visível.
**Cheque.** Pergunte quem executa e quem pode impedir a execução. Não confundir geração de texto com execução de ferramentas.

### AG-04 · Decida o que vale lembrar (42: categorias existem, falta aplicá-las)
**Fala.** “Podemos guardar que, naquela execução, a agenda divergiu do aviso. Isso não torna 20h o horário de toda aula. O que quero reaproveitar é também o procedimento de conferir a turma e a data.”
**Faça.** Distribua três fichas: episódio (A e B divergiram naquela execução); informação durável, com fonte e validade (qual quadro a coordenação usa); procedimento (regra de verificação e parada). Risque o horário antigo quando não for mais válido.
**Cheque.** Diga o que pode ser reaproveitado e o que tem de ser recuperado de novo. Não gravar dado privado do prontuário para uma demo.

### AG-05 · Pare, responda ou escale (43 e 45: repetição de diagrama sem teste)
**Fala.** “Se o cancelamento for de Aurora e estiver confirmado no aviso aplicável, respondo isso. Se o quadro falhou, não afirmo que a aula está mantida. Se os limites forem atingidos, passo a revisão para quem pode confirmar.”
**Faça.** Mostre três saídas: responder com fonte, consultar novamente dentro do orçamento ou pedir revisão. Rode C2 e depois D; preserve um rastro curto: consulta, evidência, decisão e motivo da parada. Não escreva na agenda.
**Cheque.** As três variantes precisam produzir resultados diferentes: 20h com B, cancelamento com C2, ou último horário 20h com status atual não verificado. A turma aponta o próximo responsável no caso de lacuna.

## VII. Da aula à prática

### PRAT-01 · Especifique antes de implementar (44: lista sem caso desenvolvido)
**Fala.** “Antes de escolher um framework, diga o trabalho que quer delegar, o que ele pode ler, o que nunca deve fazer e que caso provaria que funcionou.”
**Faça.** Preencha uma ficha com o caso da agenda: entrada, fontes, saída esperada, permissões, regra de parada e critérios. Teste e observe com casos normal, turma errada, conflito, sem fonte e ferramenta indisponível. Mostre no registro onde o erro apareceu.
**Cheque.** Uma descrição de ferramenta ou um protótipo que apenas roda não passa sem comparar saída contra uma referência.

### PRAT-02 · Leve a mesma estrutura a três profissões (46: direito sumiu da tela de exemplos)
**Fala.** “O mecanismo se mantém; muda o trabalho que exigirá verificação humana.”
**Faça.** Entregue três fichas: **medicina**, localizar um dado em prontuário sintético e citar campo e data, sem diagnóstico; **direito**, recuperar um precedente e conferir tribunal, data, tese e vigência, sem inventar citação; **negócios**, comparar duas propostas, citar a cláusula que sustenta a diferença e não aprovar contrato ou enviar nada. Cada grupo nomeia fonte, ferramenta, risco e revisor.
**Cheque.** Uma tarefa só vira demo se os limites, dados de ensaio e gabarito estiverem visíveis. Não chamar o exemplo de validação clínica ou jurídica.

### PRAT-03 · Volte à pergunta da abertura (47: fechamento existe; falta o teste de transferência)
**Fala.** “O teclado prevê uma palavra; para a tarefa seguinte, o que muda não é só a inteligência do texto. Muda qual informação ou ação o sistema precisa obter.”
**Faça.** Dê quatro cartões: completar frase; localizar o aviso; consultar agenda; decidir diante de fontes divergentes. A turma escolhe o mecanismo, nomeia a evidência e diz quando o sistema deve parar.
**Cheque.** O projeto final exige uma tarefa pequena, fonte verificável, limite de atuação e um caso que poderia fazê-lo falhar. MCP é forma de conexão quando apropriada, não substituto para os outros mecanismos.

## VIII. Mapa de cobertura e trava contra regressões

| Hoje | Cenas que precisam aparecer na futura edição | Teste de aceite |
|---|---|---|
| 35–36 | USO-01–02, RAG-01 | Abertura do chat, one-shot e fonte manual aparecem como ações diferentes; mostrar a lacuna antes de respondê-la. |
| 37 | RAG-02–04 | Ver recorte, consulta no mapa e retorno ao texto em momentos distintos; rejeitar C, citar B e representar falta de fonte. |
| 38 | TOOL-01–03, SKILL-01 | Uma chamada completa, conector pronto, escopo, quatro estados distintos (sucesso, vazio, erro e negado) e skill reaplicada. |
| 39 | MCP-01–03 | Ver arquitetura, descoberta/chamada e oficina com casos distintos. A busca não relacionada não devolve fatos da agenda. |
| 40–43 | AG-01–05 | Mesmo caso para workflow e agente; dois loops visíveis; memória separada de fato atual; cada variante termina com decisão correta. |
| 44–47 | PRAT-01–03 | Uma especificação preenchida, três fichas profissionais (incluindo direito) e quatro perguntas de transferência. |

**Regras para a implementação, não autorização para publicar:** registrar, para cada ID, posição, ativo, fala de apresentação e teste. Estados permitidos: visível, demonstrado em atividade, parcial ou ausente. Não marcar como entregue com apenas as notas escritas ou um ícone. Se duas ideias puderem conviver numa mesma tela, elas precisam ser reveladas separadamente e ensaiadas. Se o tempo apertar, deixar opcionais (cache, grafos, detalhes de filtros) fora da fala principal; não apagar a conferência da fonte ou a falha da ferramenta para bater um número de slides.

**Trava de mídia e conteúdo:** nenhuma mudança lateral nos slides e componentes já validados. Antes de publicar uma futura edição, comparar títulos, texto, imagens e interações com o snapshot publicado; registrar cada mudança intencional. Validar as imagens por decodificação e carregamento no navegador, não só por HTTP 200. Conferir o SHA do vídeo, manter Flappy, testar notebook e os casos positivos/negativos e abrir direto no desktop e no celular. Uma publicação que funciona no caso feliz, mas devolve a agenda numa consulta vazia, não passa.

**Revisão crítica.** A maior tentação é trocar compressão por excesso de telas. O critério não é imitar o tamanho do Papo Tech nem estourar uma meta: é dar tempo para o aluno observar um resultado, entender por que aquele resultado mudou e responder à checagem. Se a cena puder ser feita melhor em dois cliques sobre um mesmo desenho, faça dois cliques. Só não esconda uma etapa essencial numa legenda. Outra armadilha é fazer o catálogo de slides parecer um workshop pronto: até a oficina passar por ensaio com os três retornos previstos, descrevê-la como roteiro.

Referências já usadas na preparação: Papo Tech (diagramas de pipeline, RAG/MCP e harness); Stanford CS224G, aulas 5–6 (contexto e execução de ferramentas); Stanford CS329T (integração MCP); Vaswani et al. (Figura 1 histórica); caso sintético da agenda e mapa visual de 29/11. Os desenhos da nova edição podem ser autorais: crédito para figuras reaproveitadas, posições ilustrativas rotuladas e nenhuma dependência de material privado do Papo Tech no Pages público.


## IX. Notas didáticas incrementais — revisão sem compressão

Estas notas acrescentam orientação editorial sem substituir, resumir ou remover
qualquer cena, fala, interação ou recurso já descrito acima.

### Títulos narrativos dos arcos e passagens

1–4 — **Por que dá para adivinhar o que vem depois?**  
Passagem: “Se o começo muda as chances do que vem depois, podemos medir essa dependência?”

5–13 — **A língua tem regularidades que a gente consegue medir**  
Passagem: “Agora que medimos padrões em letras e sequências, podemos perguntar como uma rede aprende a ajustar seus próprios pesos.”

14–23 — **De escolher pesos a aprender com o erro**  
Passagem: “Até aqui, a rede olhava uma imagem e escolhia um dígito. Agora ela vai olhar o que já foi escrito e prever o próximo pedaço de texto.”

24–31 — **Do contexto ao texto novo**  
Passagem: “Prever o próximo token produz uma continuação plausível; ainda precisamos separar plausibilidade de conhecimento sobre um fato novo.”

32–36 — **O que o treino ensina e o que o chat ainda não sabe**  
Passagem: “O modelo aprendeu a responder; de onde virá o dado da tarefa de hoje?”

37–40 — **A resposta está num documento. Como encontrá-la?**  
Passagem: “Encontrar um trecho ajuda, mas o resultado só é confiável quando voltamos ao texto, à data e à fonte.”

41–47 — **E se a informação estiver em outro sistema?**  
Passagem: “Quando a fonte não está num documento, precisamos distinguir uma ferramenta, o protocolo de conexão e o agente que decide o próximo passo.”

48–52 — **Quando o próximo passo não está escrito**  
Passagem: “Com várias fontes e decisões possíveis, o sistema precisa de estado, limites e uma regra clara para parar.”

53–55 — **Que trabalho vale delegar?**  
Passagem: “A escolha final não é usar mais tecnologia; é definir uma tarefa verificável, com fonte, permissão e revisão humana.”

### Transições de alto impacto

#### 4 → 5 — por que voltar no tempo

Explicitar que a volta à história isola uma pergunta, em vez de abrir uma
digressão:

> O começo muda as chances do que vem depois. Podemos medir isso?

A cena seguinte apresenta Markov como uma maneira de estudar dependência numa
escala menor: uma letra ou uma pequena sequência pode alterar a próxima escolha.
A disputa histórica permanece como contexto, sem dominar a narrativa.

#### 23 → 24 — de imagem para texto

Usar a ponte:

> Até aqui, a rede olhava uma imagem e escolhia um dígito. Agora ela vai olhar
> o que já foi escrito e prever o próximo pedaço de texto.

#### 31 → 32 → 35 — treino e conhecimento novo

Ligar o que o treino ensina ao caso Aurora:

> O treino ensina regularidades gerais. Mas o chat ainda pode não saber um fato
> novo, local ou atualizado.

O caso Aurora deve introduzir essa limitação antes de RAG, ferramentas e agentes.

### Diferenciação visual entre mecanismos

Preservar Aurora e suas interações, mas separar visualmente:

- **RAG:** mapa de trechos e documentos; pergunta, candidatos, trechos recuperados e conferência de data e fonte.
- **Tool:** ida e volta estruturada; proposta de chamada, validação de permissão, execução e retorno como contexto.
- **MCP:** fronteira entre host, cliente e servidor; distinguir tools, resources e prompts, sem sugerir que o servidor controla o agente.
- **Agente:** loop de objetivo, proposta, verificação, ação, novo contexto e próxima decisão, com estado, orçamento, parada e revisão humana.

Não misturar o mapa de RAG, o fluxo da ferramenta, a fronteira do MCP e o
loop do agente. Eles respondem a perguntas diferentes.

### Slide 27 — referência histórica

Manter a figura histórica de Vaswani como referência, mas propor uma
representação simplificada e maior para ensinar o encadeamento essencial
encoder–decoder. Preservar a figura original e separar sua função histórica do
desenho causal posterior com Q/K/V. Não transformar a figura em dissecação
técnica completa.

### Slide 39 — protótipo de embeddings

A demo 3D entregue separadamente é uma proposta isolada, não uma publicação
automática no deck. Pode mostrar pontos fixos do acervo Aurora, uma consulta
movendo-se no espaço e duas consultas em português, por exemplo:

- “Que horas é a aula da Aurora?”
- “Qual turma teve a aula cancelada?”

Destacar até dois vizinhos com rótulos claros. Usar eixos semânticos escolhidos
apenas para explicar e exibir:

> Eixos escolhidos para explicar; um embedding real usa muitas dimensões sem
> rótulos.

Não exibir scores falsos nem apresentar a projeção como medição real. A
verificação da evidência continua no slide seguinte. A demo deve funcionar em
tela pequena e não depender de download de modelo em sala.

### Critérios de preservação e aceite

- Preservar todas as cenas, falas, exemplos, controles e interações existentes.
- Preservar o caso Aurora como fio condutor.
- Não reintroduzir Monte Carlo.
- Não trocar o corpus de Brás Cubas no vídeo ou na explicação de Markov.
- Não substituir texto aprovado por uma versão condensada.
- Não publicar esta proposta automaticamente no Pages.
- Manter notas privadas fora do build público.
- Registrar, em futuras edições, cada mudança intencional comparando títulos,
  texto, imagens e interações com o snapshot publicado.
- Validar imagens por decodificação e carregamento no navegador, não apenas por
  HTTP 200.
- Conferir o SHA do vídeo, manter Flappy, testar notebook e os casos positivos,
  negativos, erro e permissão negada.
- Testar desktop e telefone antes de qualquer publicação.

Estas são notas incrementais do roteiro; não autorizam alterações em slides,
vídeo, preview, produção ou branches além deste arquivo de documentação.
