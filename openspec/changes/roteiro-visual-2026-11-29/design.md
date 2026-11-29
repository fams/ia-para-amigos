# Desenho e verificação

A aula usa uma ideia por tela. Diagramas próprios ficam em SVG, Mermaid ou componentes Vue existentes; o vídeo aprovado permanece binário e imutável. A sequência deve permitir que o professor demonstre o mesmo caso do horário da aula desde a resposta sem evidência até o prontuário REST fictício.

Cada tela precisa de:
- um objetivo observável;
- uma transição explícita;
- uma visualização ou interação;
- um teste de conteúdo ou comportamento.

Antes do build:
1. comparar o fonte editável com a base `dev`;
2. conferir o SHA e a duração do MP4 aprovado;
3. evitar substituir mídia por arquivo de nome semelhante;
4. rodar build sem notas;
5. testar rotas e interações em navegador, quando o ambiente permitir.
