# IA para Amigos · Quadro de produção

OpenSpec nos bastidores: descreve o que já funciona e o que vai mudar. Não entra como conteúdo da aula. Este quadro diferencia **feito**, **publicado** e **planejado**.

## Linha de base · 20/11/2026
- **Feito e testado no pacote de 38 slides:** vídeo de Markov e controles de digrama/trigrama; Shannon; perceptron canônico e Flappy jogável.
- **Publicado:** o [GitHub Pages de prévia](https://fams.github.io/ia-para-amigos-preview/) ainda está na edição anterior de 37 slides. O pacote de 38 é a base de produção, não uma alegação de publicação.
- **Esboçado, não concluído:** treinamento/backpropagation, embeddings e Transformer com novas demonstrações; contexto, RAG, tools, MCP, agentes e memória ainda precisam de prática integrada.
- **Separado da aula:** demonstrador de triagem de artigos em medicina com dados sintéticos. Agente instalável de TCC é um projeto maior, não dependência desta entrega.
- **Fora do escopo:** reinserir Monte Carlo, reanimar o vídeo de Markov ou ensinar OpenSpec só porque passou a ser usado para produzir a aula.

## Expansão de embeddings · 21/11/2026
- **Planejado nesta mudança:** tornar visível o caminho item/token → vetor → relações no slide existente, sem criar laboratório ou exigir matemática.
- **Limite didático:** proximidade representa padrões de uso aprendidos; não é sinônimo automático, prova de verdade ou explicação completa do significado.

## Fila
1. **Especificada, não implementada:** `preparar-laboratorio-triagem`. Uma mudança ativa; cenário nominal e cenário de falha com revisão humana.
2. **A decidir depois do ensaio:** uma demonstração de treinamento visual ou um aprofundamento de contexto, conforme o que a turma precisar.
3. **Publicação:** uma decisão separada, com versão identificada e teste do link. Não confundir build aprovado e versão no ar.

## Laboratório de dígitos · 21/11/2026
- Implementado em `laboratorio-digitos/` e encaixado imediatamente após Flappy/backpropagation.
- Treino NumPy em MNIST real: seed 7, 12.000 treino, 2.000 teste, 3 épocas, 32 neurônios ocultos; acurácia final de teste 87,5%, loss 0,3949. Métricas e oito amostras reais exportadas.
- Build Slidev sem notas passou na base dev isolada.
- Vídeo original atualizado pelo render Manim aprovado, H.264, 1280×720, 39,000 s; quadros de entrada, saída e caminho de volta conferidos visualmente.
- Notebook executado em kernel Jupyter/IPython em processo, com gráfico salvo de oito dígitos antes e depois. O Chromium não iniciou por restrição de sockets; o teste de navegador continua pendente.
- Nenhum merge, push, publicação ou alteração no Pages.

## Revisão ampliada · sequência entre Flappy e LeNet · 21/11/2026
- Origem: árvore final de Lia `/tmp/mnist-base-2424`, commit-base `ff52fac2b7087eaacfb8b807318d9220539d0877`; a árvore Rosa não foi usada.
- Adicionados quatro slides autocontidos: pesos à mão → pesos aprendidos; pixel → pontuações → palpite → perda; gradientes no caminho de volta → otimizador; antes/depois com erros reais e separação treino/teste.
- O vídeo aprovado permanece em `public/videos/backprop-manim.mp4`, componente `<BackpropVideo />` e caminho público inalterados. Checksums conferidos contra `/workspace/scratch/f957051e205f/mnist-entrega`.
- Notas privadas usam falas e perguntas curtas; ilustrações esquemáticas do fluxo são originais e os dados de dígitos são os exportados do notebook.
- Não inclui revisão de Grande Sertão: Veredas, não altera abertura Stanford/Flappy e não publica nada.
- Nota didática preservada: no exemplo do vídeo, o palpite continua 1 (55% → 53%), a probabilidade do 7 sobe 20% → 22%, a perda cai e a acurácia daquele exemplo continua zero.

## Evidência da base
- `slides.md` do pacote de 38 slides, SHA-256: `ce59804f0f992da5dd988d3e3f8e7c093ecfbacf8e55ed57706f9fa9d0a2f3e1`.
- ZIP `aula-dos-amigos-markov-flappy-slidev-v2.zip`, SHA-256: `d8fcfd61ead562e6eb28477cad1c63f172260388423090b74728ea92cc2b93cd`.
- Regressões: slides 8–10 e 15–16, vídeo e controles; confirmar comportamento em tela larga e pequena antes de fechar mudança.

## Rotina
Para cada mudança: proposta (por quê) → requisitos e cenários (o que deve acontecer) → desenho e tarefas (como fazer) → prova (teste, render ou ensaio) → arquivo. Marcar um item como publicado só após conferir o link. Manter os arquivos de OpenSpec junto à fonte da aula.

## Revisão dos fundamentos · 20/11/2026
- Base: `slides.md` de 38 slides identificado acima. Chromium percorreu as 38 rotas e reproduziu a emissão da ação da rede no Flappy incorporado, a 1280 px e 390 px. Com as mesmas entradas iniciais, o viés −0,8 não bate a asa, o viés 0 bate, e o pássaro muda de posição de acordo. Os testes do motor e dos controles também passaram.
- As notas do slide 16 correspondem ao motor: três entradas, pesos, soma com viés, limiar inclusivo em zero e modo manual distinto. A demonstração não treina o perceptron.
- A revisão de fontes dos fundamentos conferiu Markov (trecho e probabilidades de transição), o relato histórico de Basharin et al. e Shannon (1948, 1951). O exemplo de compressão de 32 para 28 bits é didático e não inclui custo de comunicar a tabela.
- A mudança `explicitar-limites-demos` aplica as ressalvas no texto visível, sem mexer nos dados, no vídeo, nas notas ou na ordem da aula. Validada localmente; CI do GitHub e publicação permanecem estados separados.

## Auditoria de objetivos · revisão seguinte da prévia
- Nove pontos de entrada: 1 abertura, 5 Markov, 11 Shannon, 14 perceptron, 17 treinamento visual, 25 linguagem, 30 preparar o modelo, 35 agentes e 39 projeto.
- Demonstrações concretas: contagens e sorteios de Markov, compressão de Shannon, perceptron/Flappy, vídeo Manim e MNIST. A sequência 16–23 permanece; a pergunta do projeto fecha o percurso no 42.
- Embeddings, Transformer, contexto, RAG, tools, MCP, fluxos e agentes têm explicações ou esquemas. Não há laboratório de RAG ou agentes integrado, nem demonstração MCP com servidor real. A atividade de prompt é oral. Os dois desvios opcionais permanecem fora do percurso e não desenvolvidos.
- O slide “Próximas camadas do curso” foi retirado para não repetir intenção nem confundir resultados com trabalho previsto. Checagens ficam em notas privadas. Esta entrada não afirma nova publicação.

## Corpus integral de Machado de Assis
- A única fonte estatística atual de Markov é a transcrição completa da edição de 1881 de *Memórias Póstumas de Brás Cubas* (160 capítulos), com proveniência e delimitação em data/ORIGEM-CORPUS.md.
- Slides 8–10: filme novo, alternância explícita entre distribuição de 27 símbolos e modelo de 26 letras, comprimentos sorteados, digrama e trigrama da própria obra. Não se afirma que a distribuição do livro seja a distribuição universal do português.
- O restante da aula e a publicação principal são independentes desta mudança.
