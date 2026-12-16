export const scenes = Object.fromEntries([
  [
    "USO-01",
    "Abra o chat",
    "Volte à pergunta da abertura. O chat sabe responder, mas que fonte falta para confirmar o horário?",
    "chat",
    [
      "Minha turma é Aurora.",
      "A aula de amanhã mudou de horário?",
      "Ainda não tenho fonte para confirmar."
    ],
    "O histórico identifica a turma. Ele informa o horário?",
    "Não. Para saber o horário, precisamos de uma fonte.",
    "Do histórico ao pedido verificável."
  ],
  [
    "USO-02",
    "Um exemplo melhora o formato, não os fatos",
    "Compare a mesma pergunta com e sem um exemplo da resposta desejada.",
    "oneshot",
    [
      "Pedido: diga se a aula mudou.",
      "Exemplo de outro evento: conclusão · fonte · lacuna.",
      "Aurora: sem fonte de horário · não consigo confirmar."
    ],
    "O exemplo trouxe alguma informação sobre Aurora?",
    "Não. Ele ensinou o formato; a fonte ainda falta.",
    "Agora entregue um aviso à mão. Depois acompanhe como a aplicação pode encontrar o mesmo aviso."
  ],
  [
    "RAG-01",
    "Como a busca ajuda o modelo a responder?",
    "Com mil avisos, a aplicação pode buscar o trecho certo e entregá-lo ao modelo de linguagem. Esse fluxo é o RAG.",
    "rag-flow",
    [
      "À mão, a pessoa escolhe o aviso B e o cola junto da pergunta.",
      "A aplicação envia a pergunta ao buscador de avisos.",
      "A busca devolve o trecho do aviso B e a indicação da fonte.",
      "A aplicação envia ao LLM a pergunta e o trecho do aviso.",
      "A aula da Aurora foi remarcada para 20h, segundo o aviso B."
    ],
    "Quem busca e o que chega ao modelo de linguagem?",
    "A aplicação executa a busca. O LLM recebe a pergunta e o trecho com a fonte para gerar a resposta.",
    "Antes de buscar, como preparamos o acervo para devolver trechos?"
  ],
  [
    "RAG-02",
    "Como um aviso vira trechos para busca?",
    "Um chunk é um trecho do documento preparado para ser recuperado separadamente pela busca.",
    "chunks",
    [
      "Aviso B, inteiro",
      "Trecho que preserva turma, data e fonte",
      "Corte que perde turma e data"
    ],
    "Qual trecho você poderia citar sem completar informação por conta própria?",
    "O chunk que preserva turma, data e fonte permite conferir a que aula o horário se aplica.",
    "Como a aplicação encontra um trecho entre os muitos que preparou?"
  ],
  [
    "RAG-03",
    "Como a busca encontra os trechos?",
    "O mesmo modelo de embeddings transforma trechos e pergunta em vetores que podem ser comparados.",
    "map",
    [
      "Trechos B e C no mapa",
      "Pergunta entra no mesmo espaço",
      "Recupere os vizinhos para abrir o texto"
    ],
    "O ponto mais próximo comprova a resposta?",
    "Não. Proximidade sugere candidatos; não prova pertinência. O embedding do Transformer representa tokens já recebidos; este ajuda a localizar texto ainda ausente.",
    "O buscador devolve o texto dos trechos. Abra os cartões para conferir turma, data e origem."
  ],
  [
    "RAG-04",
    "Do trecho encontrado à resposta com fonte",
    "Confira os avisos recuperados e veja o que o modelo de linguagem recebe antes de responder.",
    "rag-check",
    [
      "Recupere B e C",
      "Confira turma, data, fonte e hora",
      "Escolha o que realmente entra no contexto"
    ],
    "Qual aviso sustenta 20h para Aurora?",
    "B. C é da turma Horizonte. Se não houver fonte aplicável, não confirme mudança nem cancelamento.",
    "O aviso registra a mudança. O que consta na agenda agora?"
  ],
  [
    "TOOL-01",
    "O aviso não é a agenda",
    "O aviso sustenta 20h. Consulte a agenda para descobrir o que ela registra agora.",
    "tool-source",
    [
      "Aviso B: comunicado da coordenação",
      "Conector demonstrativo: agenda · somente leitura",
      "Registro A: agenda ainda marca 19h, sala 2"
    ],
    "O registro da agenda revoga automaticamente o aviso?",
    "Não. Cada fonte tem um papel e uma hora. A consulta não concede permissão para escrever.",
    "Veja quem faz a consulta e para onde vai seu retorno."
  ],
  [
    "TOOL-02",
    "Acompanhe uma chamada inteira",
    "O modelo propõe; a aplicação valida e executa; o resultado volta ao modelo.",
    "flow",
    [
      "Modelo propõe: Aurora, 08/12",
      "Aplicação valida leitura e consulta",
      "Agenda retorna A: 19h, sala 2",
      "Modelo vê retorno e decide o próximo passo"
    ],
    "Quem executa a consulta?",
    "A aplicação executa conforme a permissão. O modelo recebe o retorno, não um direito de acesso próprio.",
    "Agora mude apenas o retorno da ferramenta."
  ],
  [
    "TOOL-03",
    "Negado, erro e vazio não dizem a mesma coisa",
    "O status da ferramenta faz parte da evidência.",
    "tool-states",
    [
      "Consulta autorizada",
      "Troque o retorno",
      "A resposta deve refletir o que ocorreu"
    ],
    "Pode escrever na agenda porque conseguiu lê-la?",
    "Não. Escrita é outro efeito, precisa de autorização própria e validação antes de executar.",
    "Guarde o procedimento, não os dados desta vez."
  ],
  [
    "SKILL-01",
    "Como escrever uma skill que entra na hora certa?",
    "Escreva o gatilho, o procedimento e a saída. Teste com avisos diferentes.",
    "skill",
    [
      "Pedido: confira o horário",
      "Procedimento: turma → data → fonte → lacuna",
      "Teste outro aviso e um pedido fora do escopo"
    ],
    "A skill deve entrar se o pedido for apenas reescrever um convite?",
    "A descrição deve acionar a verificação de avisos. Um pedido de estilo fica fora desse escopo.",
    "Para descobrir o horário atual, ainda precisamos de acesso à agenda."
  ],
  [
    "MCP-01",
    "Onde encaixa o MCP?",
    "O protocolo padroniza a conexão. A agenda continua sendo outro sistema.",
    "mcp-arch",
    [
      "Pessoa → aplicação (host)",
      "Cliente MCP ⇄ servidor MCP",
      "Servidor ⇄ serviço da agenda"
    ],
    "Se há uma API, já existe MCP?",
    "Não. A API é a interface do serviço; MCP padroniza outro trecho da conexão. O host controla o uso das capacidades.",
    "Inspecione o catálogo antes de chamar."
  ],
  [
    "MCP-02",
    "Descubra, chame, confira",
    "A mesma consulta da agenda passa por descoberta e chamada explícitas.",
    "mcp-run",
    [
      "Descubra as capacidades",
      "Escolha a ferramenta e os parâmetros",
      "Leia o retorno, inclusive o estado vazio"
    ],
    "Se a busca não encontra ocorrência, aparece 19h mesmo assim?",
    "Não. Sem correspondência, não devolvemos horários nem inventamos status.",
    "Troque o serviço e mantenha o padrão de conexão."
  ],
  [
    "MCP-03",
    "Como testar a conexão no ChatGPT e no Claude?",
    "Simulação com prontuário fictício DEMO-01. Estes botões não conectam nenhuma conta.",
    "workshop",
    [
      "Configure o endereço e a autenticação",
      "Confira a ferramenta, os parâmetros e as permissões",
      "Teste um retorno válido, um vazio e uma leitura negada"
    ],
    "O que você verifica além do texto da resposta?",
    "Confira se houve chamada permitida, quais parâmetros foram enviados e o que a ferramenta devolveu.",
    "Para comprovar a integração, confira a chamada no serviço. Agora voltamos à Aurora."
  ],
  [
    "AG-01",
    "O que falta verificar?",
    "A agenda mostra 19h. O aviso posterior diz 20h. Em dupla, escolham o que verificar e digam por quê.",
    "conflict",
    [
      "Agenda A → 19h",
      "Aviso B → 20h",
      "Aviso C → cancelada, mas é Horizonte"
    ],
    "Qual é a próxima verificação útil?",
    "Consulte o quadro oficial da Aurora. Se ele falhar, cite 20h como o último horário verificado e encaminhe para revisão.",
    "Compare o mesmo caso em dois modos de execução."
  ],
  [
    "AG-02",
    "Workflow ou agente?",
    "Use as mesmas fontes, permissões e orçamento para comparar.",
    "compare",
    [
      "Workflow: siga etapas e condições planejadas",
      "Agente: escolha a próxima consulta pelo que voltou",
      "Compare a evidência e a parada"
    ],
    "O workflow deve perder para o agente parecer melhor?",
    "Não. Ambos devem acertar o caso simples; o fluxo fixo pode ter condições e ser preferível quando é suficiente.",
    "Vamos projetar o agente que investiga esse conflito."
  ],
  [
    "AG-06",
    "Especifique o agente antes de programar",
    "Tarefa da Aurora. Descobrir o horário indicado pelas fontes e sinalizar o que ficou sem confirmação.",
    "spec",
    [
      "Entrada · turma e data da aula.",
      "Ferramentas · consultar agenda e quadro oficial, em modo de leitura.",
      "Saída · resposta, fonte e condição de parada. Até duas consultas."
    ],
    "Qual lacuna exige revisão humana?",
    "Se a agenda divergir do aviso e o quadro não puder confirmar, a coordenação recebe a pendência.",
    "Vamos ver como o programa garante esses limites durante a execução."
  ],
  [
    "AG-03",
    "Dois loops, duas responsabilidades",
    "O modelo continua texto. O programa ao redor coordena a execução.",
    "harness",
    [
      "Dentro: prever token → anexar → repetir",
      "Fora: propor → validar → executar → observar",
      "Controle: estado, permissões, orçamento e parada"
    ],
    "Quem pode barrar uma chamada?",
    "O harness, camada de software ao redor do modelo. Ele aplica as regras de execução e registra o resultado.",
    "Siga o programa completo no próximo slide, da primeira consulta à decisão."
  ],
  [
    "AG-07",
    "Execute o agente, passo a passo",
    "Preveja a decisão antes de avançar. Depois troque o resultado e veja se o agente toma outro caminho.",
    "agent-run",
    [
      "Proposta da ação",
      "Validação e retorno da ferramenta",
      "Nova consulta ou resposta"
    ],
    "Quando o agente faz uma segunda consulta?",
    "Quando a agenda diverge do aviso B. Se as fontes já indicam o mesmo horário, uma consulta basta neste exercício.",
    "Agora deixe o objetivo igual e mude a permissão ou o orçamento."
  ],
  [
    "AG-08",
    "O agente pede. A aplicação pode barrar.",
    "A primeira consulta devolve a agenda. Teste dois motivos pelos quais a segunda pode ser bloqueada.",
    "agent-limits",
    [
      "Proposta de ler o quadro oficial",
      "Bloqueio antes da execução",
      "Resposta com a pendência e o revisor"
    ],
    "Uma consulta bloqueada conta como executada?",
    "O rastro registra a proposta e o motivo do bloqueio. A ferramenta ficou sem execução.",
    "O rastro da execução também ajuda a decidir o que guardar."
  ],
  [
    "AG-04",
    "O que vale lembrar?",
    "Proveniência e validade separam memória útil de uma resposta velha.",
    "memory",
    [
      "Episódica: A e B divergiram naquele teste",
      "Semântica: onde a coordenação publica",
      "Procedural: como validar turma, data e autoridade"
    ],
    "20h vira a regra de todas as aulas?",
    "Não. Foi um dado daquela ocorrência. Reaproveite o método; revalide fatos.",
    "Agora decida quando parar."
  ],
  [
    "AG-05",
    "Responda, consulte ou peça revisão",
    "Pare quando a evidência sustentar a resposta ou quando faltar acesso, tempo ou autorização.",
    "end-states",
    [
      "Rastro: consulta · retorno · decisão",
      "Compare três variantes independentes",
      "Registre por que parou; não escreva na agenda"
    ],
    "Se o quadro oficial estiver fora do ar, a aula está mantida?",
    "Não sabemos. 20h é o último horário verificado, não confirmação do status atual.",
    "Transforme essas saídas esperadas em testes repetíveis."
  ],
  [
    "AG-09",
    "Escreva o teste antes de mudar a regra",
    "Dê ao agente a mesma tarefa e altere apenas o que uma fonte retorna ou o que ele tem permissão para fazer.",
    "spec",
    [
      "Quadro confirma B → responda 20h e cite B.",
      "Quadro cancela a Aurora → cite C2 e pare.",
      "Fonte indisponível, leitura negada ou limite atingido → registre a lacuna e peça revisão."
    ],
    "O que você verifica além da resposta?",
    "A fonte citada, o motivo de parada e as consultas que realmente foram executadas.",
    "Agora vamos preencher uma execução exemplar, antes de abrir o laboratório."
  ],
  [
    "PRAT-01",
    "Uma entrega completa para a Aurora",
    "Teste a skill e a ferramenta separadamente. Depois combine as duas.",
    "spec",
    [
      "Entrada · Aurora, 08/12. A agenda A diz 19h. O aviso B diz 20h.",
      "Ação permitida · ler o quadro oficial para resolver a divergência. O quadro ficou fora do ar.",
      "Entrega · “O aviso B indica 20h. O horário atual segue sem confirmação.” Encaminhe à coordenação."
    ],
    "O que a outra dupla precisa conseguir conferir?",
    "Que B é da Aurora naquela data, que a consulta respeitou a permissão e que a pendência foi encaminhada.",
    "Abra o notebook para observar o que o agente faz com o retorno."
  ],
  [
    "PRAT-04",
    "Oficina Jupyter · rode, mude, teste",
    "O notebook usa dados fictícios, Python padrão e uma política local no lugar do modelo.",
    "spec",
    [
      "Rode a Aurora com o quadro disponível. Leia o rastro de uma ação por vez.",
      "Troque o quadro para indisponível. Preveja a resposta antes de rodar.",
      "Mude a quantidade de consultas permitidas e rode os testes de evidência e parada."
    ],
    "Que parte do código um LLM poderia substituir?",
    "A proposta da próxima ação. A aplicação continua verificando acesso, orçamento e resultados.",
    "Escolha um caso para aplicar a mesma estrutura fora da agenda."
  ],
  [
    "PRAT-02",
    "Três profissões, o mesmo método",
    "Escolham um caso. Escrevam as duas respostas e indiquem a fonte, a permissão e a condição de parada.",
    "professions",
    [
      "Medicina · consulte um campo fictício, sem diagnóstico",
      "Direito · confira tribunal, data, tese e vigência",
      "Negócios · cite a cláusula que sustenta a comparação"
    ],
    "Qual é o revisor e o limite de cada caso?",
    "Profissional do domínio decide. A demo recupera, compara e apresenta evidência, não decide nem envia.",
    "Use o caso escolhido para montar a entrada, a ferramenta e a regra de parada."
  ],
  [
    "PRAT-05",
    "Monte a skill, conecte e teste em dupla",
    "Uma pessoa monta e a outra confere a fonte. Troquem os papéis no teste com falha.",
    "spec",
    [
      "Escrevam quando a skill entra, quais passos segue e que evidência precisa citar.",
      "Conectem uma ferramenta de leitura ou rodem o ensaio. Confiram entrada e retorno.",
      "Juntem skill e ferramenta. Testem com fonte e com falha. Registrem por que o agente parou."
    ],
    "Que condição deve fazer o agente pedir revisão?",
    "A tarefa, a fonte ou a autorização ainda deixam uma lacuna que a aplicação não consegue resolver.",
    "Passe a ficha e as duas saídas para outra dupla revisar."
  ],
  [
    "PRAT-03",
    "Escolha o mecanismo antes da ferramenta",
    "Em 8 minutos, outra dupla confere os dois testes. Depois respondam juntos à pergunta da abertura.",
    "quiz",
    [
      "Complete a frase",
      "Ache o aviso",
      "Consulte a agenda",
      "Resolva fontes divergentes com limites"
    ],
    "O que faz o trabalho, e como você confere?",
    "Responda com o mecanismo, a fonte e o limite. MCP é uma forma de conectar, não uma resposta para todos os casos.",
    "Aurora de novo. Que evidência nos permitiria dizer que a aula de amanhã mudou de horário?"
  ]
].map(([id,title,lead,visual,steps,question,answer,bridge])=>[id,{id,title,lead,visual,steps,question,answer,bridge}]))
