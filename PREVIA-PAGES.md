# Prévias de IA para Amigos no GitHub Pages

Cada prévia abre diretamente o Slidev em `/{branch}/` dentro do site do repositório. Abra `/previas/` para comparar as opções. Um nome como `teste/layout` gera `/teste/layout/`. O parâmetro `--base` do Slidev faz os assets acompanharem essa rota.

Na branch que deseja publicar, confirme que o workflow **Solicitar prévia no Pages** já faz parte do histórico. Coloque `#publish` como palavra separada na mensagem do último commit do push:

```sh
git commit --allow-empty -m "Atualiza a prévia #publish"
git push
```

A publicação usa a revisão do último push marcado naquela branch. Pushes seguintes sem a marca conservam a revisão anterior. O Pages reúne a versão oficial e as prévias no mesmo artefato. As solicitações são recuperadas do histórico disponível do GitHub Actions, e a branch deve continuar no repositório. Para restaurar uma prévia cuja execução antiga tenha sido removida, envie um novo commit com o marcador.

O build publica somente arquivos estáticos da aula. A etapa do Slidev omite notas do apresentador, e endereços de acesso restrito são removidos e conferidos no resultado. O ambiente de deploy executa no contexto da `main`; a compilação das prévias e a publicação são jobs distintos. Gravações e documentos que precisem de acesso restrito continuam fora do Pages.
