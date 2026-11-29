# Roteiro visual rastreável · Aula dos Amigos · 2026-11-29

Base: fonte editável de 47 slides, branch `dev`, commit `2424c4f56a8a55323557a634702995ab12f88e2d`.
Destino desta revisão: `aula/roteiro-visual-2026-11-29`.
Regra: preservar literalmente o MP4 aprovado do slide 8, SHA-256 `0d67e869b77e4ac8372d486ce7a97d3df791a8d533cbe39970b523126cfebf4e`.

## Plano por tela

| # | Tela | Objetivo observável | Transição | Visual/interação | Verificação |
|---:|---|---|---|---|---|
| 1 | Abertura: teclado | Mostrar que o contexto restringe a próxima palavra | Do teclado para previsão | Teclas e sugestões em movimento | Sugestões aparecem sem alegar compreensão |
| 2 | IA no cotidiano | Dar exemplos de previsão e classificação | Da experiência comum para o mecanismo | Imagem autoral com uma pergunta central | Texto legível e fonte indicada |
| 3 | Streaming | Mostrar recomendação como previsão baseada em pistas | De recomendação para linguagem | Fluxo histórico → hipótese | Não confundir recomendação com intenção |
| 4 | Pergunta de Markov | Formular a pergunta sobre dependência | Da palavra seguinte para regularidade | Cartela curta com a pergunta | A turma consegue repetir a pergunta |
| 5 | Independência e Markov | Distinguir independência de dependência estatística | Markov → literatura | Linha histórica original | Checar datas e ressalvas históricas |
| 6 | Letra anterior | Mostrar que o antecedente muda probabilidades | Dependência → contagem | Barras com denominadores visíveis | Testar percentuais e rótulos |
| 7 | Letras em sequência | Tornar a transição observável | Contagem → corpus | Animação de letras com destaque do par | Regressão de contagem |
| 8 | Machado e Shannon | Usar o vídeo aprovado como ponte narrativa | Corpus → informação | MP4 aprovado, sem re-renderizar | SHA-256 exato e duração aprovada |
| 9 | Régua de Markov | Mostrar amostragem de uma distribuição | Distribuição → escolha | Régua 1–1000 com entrada manual | Repetir sorteio e conferir faixa |
| 10 | Digrama/trigrama | Mostrar o efeito de contexto adicional | Contexto curto → surpresa | Alternância interativa entre modelos | Contextos sem dados exibem falha clara |
| 11 | Shannon | Definir incerteza antes do próximo símbolo | Probabilidade → informação | Palpites visuais e fonte histórica | Não atribuir exemplo inventado ao artigo |
| 12 | Entropia | Explicar surpresa média | Informação → custo | Fichas com frequências | Conferir cálculo didático |
| 13 | Compressão | Relacionar frequência e códigos curtos | Entropia → bits | Código revelado por etapas | Decodificação volta ao original |
| 14 | IA simbólica | Situar regras explícitas em uma tela | Regras → parâmetros | Um diagrama simples, sem excesso | Chomsky/Skinner tratados com ressalva |
| 15 | Perceptron | Mostrar soma ponderada e limiar | Regras → pesos | Microrrede com pesos editáveis | Alterar peso muda saída |
| 16 | Flappy com pesos | Mostrar decisão manual em um ambiente | Perceptron → ação | Flappy jogável, entradas e pesos visíveis | Pausa, reinício e pesos manuais funcionam |
| 17 | Pesos manuais/aprendidos | Separar ajuste humano de treino | Ação → aprendizado | Comparação lado a lado | Não chamar pesos manuais de treinados |
| 18 | Entrada, oculta, saída | Identificar as camadas mínimas | Um neurônio → rede | Nós e conexões iluminados | Rótulos permanecem legíveis |
| 19 | Dígito na rede | Mostrar o caminho de uma imagem | Rede → previsão | MNIST atravessa as camadas | Predição e rótulo ficam visíveis |
| 20 | Perda | Mostrar como medir o erro | Previsão → correção | Probabilidades e perda atualizadas | Caso sem fonte de verdade é sinalizado |
| 21 | Backpropagation | Mostrar o caminho do erro | Perda → gradientes | Animação do retorno pelas camadas | Diferenciar gradiente de atualização |
| 22 | Treino MNIST | Demonstrar treino mínimo completo | Gradiente → repetição | Notebook/demonstração pronta | Métricas e amostras reproduzem |
| 23 | Erros reais | Mostrar que aprender não elimina incerteza | Treino → avaliação | Acertos e erros reais | Separar treino e teste |
| 24 | Visão para linguagem | Fazer a ponte sem genealogia falsa | CNN → sequências | LeNet/AlexNet como marcos visuais | Não explicar convolução no fluxo |
| 25 | RNN | Mostrar estado que percorre sequência | Visão → linguagem | Palavras passam por estado | Limite de dependência longa aparece |
| 26 | Atenção como resposta | Comparar RNN e atenção com pista distante | RNN → Transformer | Linha distante se ilumina | Exemplo mantém ordem causal |
| 27 | Embeddings | Definir vetor e espaço | Sequência → representação | Mapa 2D/3D manipulável | Projeção identificada como simplificação |
| 28 | Transformer histórico | Mostrar encoder–decoder como figura histórica | Embedding → arquitetura | Figura 1 de *Attention Is All You Need* identificada | Não apresentar como arquitetura única atual |
| 29 | Q/K/V separado | Dar intuição sem derivação pesada | Arquitetura → consulta | Desenho causal próprio em tela separada | Q/K/V não misturado com a Figura 1 |
| 30 | Geração | Tornar logits, softmax e top-k/p visíveis | Representação → token | Barras e escolhas passo a passo | Caso sem evidência não vira fato |
| 31 | GPT/BERT | Comparar objetivos sem lista de marcas | Geração → modelos | Dois percursos visuais | Não reduzir BERT a “entender” |
| 32 | Pré-treino | Mostrar previsão em grande corpus | Modelo → preparação | Tokens, perda e repetição | Diferenciar dado, objetivo e avaliação |
| 33 | SFT | Mostrar ajuste comportamental | Pré-treino → tarefa | Mesmo modelo, novo conjunto de exemplos | Não chamar SFT de conhecimento novo |
| 34 | RLHF/RLVR | Separar sinais humanos e verificáveis | SFT → recompensa | Caso com dois sinais distintos | Verificador não equivale a verdade universal |
| 35 | Chat ao vivo | Mostrar resposta one-shot sem evidência | Modelo → uso | Pergunta única sobre horário da aula | Resposta sem fonte fica marcada |
| 36 | PDF | Mostrar contexto verificável | Chat → documento | PDF entra como fonte | Citação aponta para o PDF |
| 37 | Chunks | Mostrar chunk ruim e bom | PDF → recuperação | Corte lado a lado | Busca reproduz caso positivo e negativo |
| 38 | Mapa de embeddings | Mostrar busca semântica | Chunks → proximidade | Pontos e consulta em mapa | Proximidade não prova verdade |
| 39 | Trechos no contexto | Mostrar recuperação antes da resposta | Busca → contexto | Trechos selecionados destacados | Fonte, trecho e resposta permanecem ligados |
| 40 | Tool loop | Mostrar ferramenta com permissão | Contexto → ação | Agenda fictícia, leitura, confirmação | Permissão negada e caso sem fonte testados |
| 41 | Conector e MCP | Separar conector pronto de MCP | Ferramenta → protocolo | Catálogo → chamada → resultado | Não chamar conector de MCP sem confirmação |
| 42 | Workflow e agente | Explicar a diferença pelo loop | Ferramenta → agente | Dois fluxos lado a lado | Critério de decisão fica explícito |
| 43 | Memória e parada | Mostrar memória episódica, semântica e procedural | Agente → controle | Loop com orçamento e condição de parada | Execução longa é interrompida |
| 44 | Harness e revisão | Mostrar teste, observação e humano | Controle → construção | Dois loops, rastros e revisão humana | Falha e intervenção são reproduzíveis |
| 45 | Prontuário fictício | Aplicar REST somente leitura | Construção → oficina | API fictícia, dados sintéticos e permissão | Nenhum dado real ou escrita |
| 46 | Oficinas profissionais | Adaptar para direito, medicina e negócios | Protótipo → aplicações | Três casos com evidência e limites | Cada caso tem revisão profissional |
| 47 | Projeto final | Fechar com especificação e critério | Aplicações → trabalho final | Pergunta → especificação → evidência | Entrega exige teste, fonte e condição de parada |

## Conteúdo opcional

- Convolução: permanecer oculto e sem aprofundamento matemático.
- GANs, difusão, Stable Diffusion e Wan: trilha posterior, sem reintroduzir no percurso principal.
- Grafos: conteúdo posterior, não requisito desta revisão.
- Monte Carlo: não reintroduzir.

## Bloqueio de mídia

O arquivo local `public/videos/backprop-manim.mp4` tem SHA-256 `639389a67cbdbe65e54d09b937c147d87ea0fafcf3fdf6f9cac1cda5ff762829`, diferente do SHA aprovado. A revisão não pode substituir o MP4 sem recuperar a mídia aprovada.
