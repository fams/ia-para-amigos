# Cobertura de produção

- Cenas USO-01 até PRAT-03: slides 35–55 em ordem, 21 telas independentes, cada uma com demonstração e checagem. As instruções detalhadas ficam privadas; a prévia expõe apenas a aula.
- Mudanças intencionais antes do slide 35: na cena 4, recuperado o exemplo do guarda-chuva/portão; no 27, figura original e esquema causal passam a ser quadros alternáveis. Nenhuma renumeração dos slides 1–34.
- O cenário sintético usa Aurora, 08/12/2026. A agenda A e o aviso B são fontes diferentes; o aviso C se refere a Horizonte. As variantes C2 e D não são fatos simultâneos.
- Oficina: cliente MCP stdio e REST são executáveis locais sintéticos, junto de um guia. Interação do slide é simulação local, não acesso remoto. Não há operação mutável.
- Testes verificam a continuidade do conteúdo, resolução dos cenários, limite das permissões e a diferença entre erro e busca vazia. Os atalhos/controles dos slides anteriores não são substituídos.
- Sem merge nas branches principais. O repositório público recebe somente a apresentação estática e os arquivos públicos de apoio autorizados, sem notas de professor ou especificações privadas.

## Correção de enquadramento

A auditoria do artefato de 55 slides reproduziu cortes (5, 7, 17, 25 e 27) e descobriu que a barra de navegação invisível interceptava cliques em paisagem. Manter o palco 16:9 sem empilhar seus cartões por largura externa, preservar o texto e as mídias, usar espaço separado para a barra e testar o conteúdo e os botões nos dois sentidos da tela.
