# Aula dos Amigos — roteiro slide a slide

Documento de leitura rápida para acompanhar a apresentação de 55 slides.
Ele descreve o que cada slide já contém e o que deve conter nas próximas
revisões. O roteiro integral e as notas de preservação continuam no arquivo
canônico `roteiro.md`; este arquivo não o substitui.

> **Nota sobre a contagem.** Este guia usa 55 slides porque essa foi a
> versão de referência publicada e validada no estado anterior da apresentação.
> A contagem futura não está garantida: qualquer edição que una, divida ou
> remova telas deverá renumerar este guia e registrar a diferença. Este arquivo
> descreve a referência; não fixa a quantidade final nem autoriza publicação.

## Arco 1 — Por que dá para adivinhar o que vem depois? (slides 1–4)

### Slide 1 — A pergunta de abertura
**Tem:** título da aula e a provocação sobre prever o que vem depois.  
**Terá:** a promessa de observar, em exemplos concretos, como uma máquina
produz previsões sem tratá-la como magia.

### Slide 2 — Uma previsão cotidiana
**Tem:** exemplo de recomendação/continuação familiar para mostrar que prever
não é o mesmo que compreender tudo.  
**Terá:** uma pergunta curta para a turma identificar qual contexto foi usado.

### Slide 3 — A frase que muda de final
**Tem:** “Vou chegar mais...” com finais diferentes.  
**Terá:** o contraste entre começo, contexto e expectativa, preparando a ideia
de dependência.

### Slide 4 — O começo muda as chances
**Tem:** a ponte entre palavras e letras.  
**Terá:** “Para escapar da chuva, ele abriu o ___” versus “Para entrar em casa,
ele abriu o ___”; depois, a redução para a pergunta “qual letra costuma vir
depois de Q?”. Passagem para Markov: “Podemos medir isso?”

## Arco 2 — A língua tem regularidades que a gente consegue medir (slides 5–13)

### Slide 5 — Por que recuar na história?
**Tem:** a entrada histórica de Markov e a pergunta sobre independência.  
**Terá:** explicação explícita de que voltamos no tempo para isolar a ideia de
dependência em uma escala menor, não para mudar de assunto.

### Slide 6 — Regularidades em vogais e consoantes
**Tem:** retrato creditado, barras de vogais/consoantes e denominadores
próprios.  
**Terá:** comparação entre ordem original e embaralhada, sem sugerir que
dependência sozinha prove a lei dos grandes números.

### Slide 7 — Brás Cubas como corpus
**Tem:** folha de rosto e apresentação do corpus de *Memórias Póstumas de
Brás Cubas*.  
**Terá:** a regra de contagem: cada letra pode fornecer contexto para a
seguinte; transições entre palavras seguem a convenção definida no roteiro.

### Slide 8 — Contagem de pares
**Tem:** vídeo Manim, contagem incremental e a matriz de transições.  
**Terá:** texto legível entrando da direita para a esquerda; uma letra viaja
por vez até sua coluna; as linhas recebem as contagens; começo em velocidade
de leitura, aceleração gradual e retorno à velocidade normal na frase final.

### Slide 9 — Q → U
**Tem:** destaque para a transição Q→U.  
**Terá:** a distinção entre contagem bruta/colorida e probabilidade por linha;
o par mostra para onde a letra seguinte vai, sem sugerir que Q seja uma
distribuição independente.

### Slide 10 — Da contagem à distribuição
**Tem:** distribuição final, régua e transformação da matriz 2D.  
**Terá:** a matriz permanecer no mesmo lugar enquanto as alturas passam a
representar probabilidades por linha; só depois ocorre a rotação para 3D.

### Slide 11 — Sorteio de uma próxima letra
**Tem:** régua/sorteio e escolha de uma letra segundo a distribuição.  
**Terá:** formação visível de pseudo-palavras, uma letra por vez, com pausa
suficiente para acompanhar cada escolha.

### Slide 12 — Comprimentos e contexto
**Tem:** comprimentos sorteados e comparação entre usar uma ou mais letras de
contexto.  
**Terá:** explicar que o comprimento da pseudo-palavra e a ordem de geração
são partes distintas do experimento.

### Slide 13 — Digrama e trigrama
**Tem:** contraste entre olhar uma letra e olhar duas letras anteriores.  
**Terá:** mostrar o ganho de contexto sem apresentar Markov como arquitetura
de LLM.

## Arco 3 — De escolher pesos a aprender com o erro (slides 14–23)

### Slide 14 — Regras ou padrões aprendidos?
**Tem:** contraste entre seguir uma tabela de regras e aprender pesos.  
**Terá:** ligar a ideia de distribuição observada à necessidade de ajustar
parâmetros.

### Slide 15 — Um neurônio
**Tem:** neurônio canônico, entradas, pesos, soma e limiar.  
**Terá:** mostrar o que um peso muda, sem exigir matemática formal.

### Slide 16 — Flappy com pesos editáveis
**Tem:** Flappy embutido, início aleatório e edição manual de pesos.  
**Terá:** alterar um peso por vez e comparar a decisão; preservar o jogo e sua
interação.

### Slide 17 — O problema de escalar
**Tem:** muitos pesos e a impossibilidade prática de escolher todos à mão.  
**Terá:** preparar a pergunta “como o erro aponta para a próxima mudança?”.

### Slide 18 — Pixels entram
**Tem:** imagem de dígito/pixels entrando na rede.  
**Terá:** ligar entradas visuais a uma tarefa concreta: escolher entre 0 e 9.

### Slide 19 — Camadas escondidas
**Tem:** pixels → camada oculta → saídas.  
**Terá:** mostrar que camadas intermediárias combinam sinais, sem atribuir a
cada neurônio um significado humano fixo.

### Slide 20 — Uma previsão
**Tem:** saídas 0–9 e a escolha do dígito mais provável.  
**Terá:** separar previsão de acerto; a rede ainda pode errar.

### Slide 21 — A perda
**Tem:** comparação entre previsão e rótulo correto.  
**Terá:** tornar visível o erro que será usado para ajustar os pesos.

### Slide 22 — Gradiente e atualização
**Tem:** previsão → perda → gradiente → passo do otimizador.  
**Terá:** explicar que backprop calcula gradientes e o otimizador atualiza
pesos.

### Slide 23 — Treino e teste
**Tem:** ciclos de treino e avaliação.  
**Terá:** mostrar erro real do conjunto de teste e fazer a ponte: a rede agora
aprende padrões, mas ainda precisamos fazê-la lidar com texto.

## Arco 4 — Do contexto ao texto novo (slides 24–31)

### Slide 24 — Próximo pedaço de texto
**Tem:** transição do dígito para tokens e frases.  
**Terá:** “Até aqui, a rede olhava uma imagem e escolhia um dígito. Agora ela
vai olhar o que já foi escrito e prever o próximo pedaço de texto.”

### Slide 25 — Tokens
**Tem:** frase dividida em tokens.  
**Terá:** mostrar que tokens não são necessariamente palavras inteiras e que
o contexto é anexado passo a passo.

### Slide 26 — Vetores
**Tem:** tokens transformados em vetores.  
**Terá:** explicar representação numérica sem chamar os eixos de significados
humanos fixos.

### Slide 27 — RNN e contexto
**Tem:** RNN carregando estado e a dificuldade de manter pistas distantes.  
**Terá:** repetir a mesma frase e mostrar que a informação relevante pode
estar longe.

### Slide 28 — Transformer histórico
**Tem:** Figura 1 de Vaswani como objeto histórico encoder–decoder.  
**Terá:** uma representação maior e simplificada para ensinar; a figura
completa permanece como referência, sem dissecação excessiva.

### Slide 29 — Atenção entre posições
**Tem:** posições da frase ligadas por atenção.  
**Terá:** explicar a intuição de conectar pistas relevantes, sem confundir
com busca em documentos.

### Slide 30 — Q, K e V
**Tem:** desenho causal separado com Q/K/V.  
**Terá:** manter Q/K/V distinto de KV cache e da arquitetura histórica
encoder–decoder.

### Slide 31 — Decodificação
**Tem:** placar, softmax, filtros opcionais e retorno do token ao contexto.  
**Terá:** sequência explícita: logits → probabilidades → top-k/top-p →
amostragem → anexar token → repetir.

## Arco 5 — O que o treino ensina e o que o chat ainda não sabe (slides 32–36)

### Slide 32 — Pré-treino
**Tem:** próximo token observado em muitos textos.  
**Terá:** dizer que o treino aprende regularidades gerais; isso não garante o
fato atual da agenda Aurora.

### Slide 33 — Fine-tuning/SFT
**Tem:** exemplo de resposta desejada.  
**Terá:** distinguir aprender formato/comportamento de adquirir uma fonte
atualizada.

### Slide 34 — RL e sinais de resultado
**Tem:** tentativas favorecidas ou desfavorecidas por um sinal.  
**Terá:** introduzir o papel de avaliação sem afirmar que RL torna toda
resposta factual.

### Slide 35 — Abrindo o chat
**Tem:** conversa e exemplo one-shot.  
**Terá:** mostrar que uma instrução ou exemplo pode mudar o formato, mas não
criar acesso à agenda.

### Slide 36 — O caso Aurora
**Tem:** pergunta “A aula de amanhã mudou de horário?”.  
**Terá:** mostrar a lacuna: sem documento ou sistema consultado, o chat não
deve afirmar o horário.

## Arco 6 — A resposta está num documento. Como encontrá-la? (slides 37–40)

### Slide 37 — RAG: colocar o aviso no contexto
**Tem:** aviso da coordenação e trechos recuperados.  
**Terá:** distinguir colar um documento manualmente de recuperar apenas os
trechos relevantes.

### Slide 38 — Cortar documentos
**Tem:** corte ruim versus trecho com turma, data, hora e fonte.  
**Terá:** mostrar por que um trecho precisa carregar o contexto que sustenta
a resposta.

### Slide 39 — Embeddings como mapa
**Tem:** mapa 2D de trechos e consulta.  
**Terá:** protótipo 3D esquemático opcional: pontos Aurora fixos, duas consultas
e até dois vizinhos destacados. Exibir: “Eixos escolhidos para explicar; um
embedding real usa muitas dimensões sem rótulos.”

### Slide 40 — Recuperar e conferir
**Tem:** trechos recuperados voltando ao texto original.  
**Terá:** comparar Aurora e Horizonte, rejeitar o trecho errado, conferir data
e fonte e responder apenas o que a evidência sustenta.

## Arco 7 — E se a informação estiver em outro sistema? (slides 41–47)

### Slide 41 — Tool: o aviso não é a agenda
**Tem:** documento de um lado e agenda fictícia do outro.  
**Terá:** mostrar que são fontes diferentes e perguntar quais permissões são
necessárias para leitura.

### Slide 42 — Uma chamada inteira
**Tem:** setas entre proposta do modelo, aplicação, ferramenta e resultado.  
**Terá:** revelar em ordem: proposta estruturada → validação/permissão →
execução → resultado → resposta.

### Slide 43 — Limites da ferramenta
**Tem:** estados de sucesso, vazio, erro e permissão negada.  
**Terá:** impedir que “não consultado”, “falhou” e “não encontrou” virem a
mesma resposta.

### Slide 44 — Skill
**Tem:** procedimento reutilizável para conferir turma, data, fonte e lacuna.  
**Terá:** distinguir prompt desta conversa de skill reaproveitável; skill não
é autorização para executar ferramenta.

### Slide 45 — MCP: quem é quem
**Tem:** host, cliente MCP, servidor e sistema fictício.  
**Terá:** mostrar que o host contém o cliente e controla a aplicação; o
servidor não controla o agente.

### Slide 46 — Descoberta, chamada e resultado
**Tem:** catálogo fictício de capacidades.  
**Terá:** animar descoberta → chamada de leitura → retorno ou erro; distinguir
tools, resources e prompts.

### Slide 47 — Oficina segura
**Tem:** servidor opcional com dados fictícios e somente leitura.  
**Terá:** testar registro válido, inexistente e fora do escopo, sem credenciais,
escritas, comandos arbitrários ou endpoints externos.

## Arco 8 — Quando o próximo passo não está escrito (slides 48–52)

### Slide 48 — Fontes divergentes
**Tem:** agenda às 19h e aviso às 20h, com origem e horário de captura.  
**Terá:** perguntar qual consulta reduz a incerteza, sem escolher por
conveniência.

### Slide 49 — Workflow
**Tem:** sequência predeterminada de consultas e condições.  
**Terá:** mostrar que ramificações programadas podem resolver casos conhecidos.

### Slide 50 — Agente
**Tem:** objetivo, proposta, ferramenta, contexto e próxima decisão.  
**Terá:** diferenciar escolha adaptativa de workflow, sem tratar agente como
autorização irrestrita.

### Slide 51 — Harness
**Tem:** loop externo envolvendo o loop interno de geração token a token.  
**Terá:** marcar estado, permissões, orçamento, registros, parada e revisão
humana.

### Slide 52 — Parar ou escalar
**Tem:** variantes: confirmação, cancelamento para Aurora e sistema
indisponível.  
**Terá:** responder com fonte, fazer nova consulta dentro do orçamento ou
pedir revisão; nunca inventar certeza.

## Arco 9 — Que trabalho vale delegar? (slides 53–55)

### Slide 53 — Especificar antes de implementar
**Tem:** ficha de tarefa com entrada, fontes, saída e limites.  
**Terá:** incluir regra de parada, permissão, teste positivo e casos de erro.

### Slide 54 — Medicina, direito e negócios
**Tem:** três fichas profissionais.  
**Terá:** medicina: dado sintético com campo/data; direito: precedente com
tribunal/data/vigência; negócios: cláusula comparada sem aprovação automática.

### Slide 55 — Volta à pergunta inicial
**Tem:** síntese dos mecanismos e fechamento.  
**Terá:** a turma escolher entre completar frase, RAG, tool, MCP, workflow ou
agente, nomear a evidência e dizer quando o sistema deve parar.

## Regras transversais

- Preservar Brás Cubas, o vídeo aprovado, Flappy e as interações existentes.
- Não reintroduzir Monte Carlo.
- Não confundir Markov com a arquitetura de um LLM.
- Não afirmar fatos da agenda Aurora sem fonte.
- Manter notas privadas fora do build público.
- Tratar a demo 3D de embeddings como esquemática, sem scores falsos.
- Distinguir RAG, tool, MCP e agente visualmente e conceitualmente.
