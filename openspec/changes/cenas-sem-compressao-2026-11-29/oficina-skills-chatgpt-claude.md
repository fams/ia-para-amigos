# Construir uma skill e integrar uma ferramenta

## Mantém

A ordem e o total de 61 slides, o caso Aurora, o vídeo de Markov, a simulação de agentes, o notebook e a oficina MCP local com prontuário fictício. As notas de aula ficam no fonte.

## Muda

- Slide 34: encerra o treino e abre a pergunta de Aurora. A decisão de como consultar as fontes vira conteúdo explícito no arco de agentes.
- Slide 44: a dupla escreve o gatilho e o procedimento do `SKILL.md`, reaplica o método e prepara testes de ativação. Inclui um exemplo editável com referências e gabarito.
- Slide 47: mostra os caminhos de integração no ChatGPT e no Claude com abas. O ensaio local permanece disponível para comparar retorno válido, vazio e negado. O guia separa a instalação da skill, a conexão com uma ferramenta e a execução de um teste.
- Slides 57 e 60: primeiro exercitar uma skill e validar a ferramenta, depois reunir as duas no agente. O notebook segue disponível para estudar o loop.

## Aceite

O caso Aurora mostra que a mesma instrução funciona com entradas diferentes. O guia tem um pedido que deve acionar a skill, um que não deve e um caso sem evidência. O aluno pode separar o teste de ativação do teste da consulta e conferir entradas, retorno e permissões. A integração em uma conta elegível exige um endpoint de aula preparado e autorização da conta. O ensaio local identifica-se como simulação e não usa contas externas.

Fontes consultadas em 10/12/2026: [Skills no ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), [MCP no ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), [migração de GPTs personalizados](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq), [Skills no Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude) e [conectores MCP no Claude](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).
