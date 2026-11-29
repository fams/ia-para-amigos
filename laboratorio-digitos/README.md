# Laboratório de dígitos · Aula dos Amigos

**Aula prática de referência:** Michael Nielsen, [capítulo 1, reconhecimento de dígitos manuscritos](https://neuralnetworksanddeeplearning.com/chap1), seção sobre implementação da rede, e [capítulo 2, backpropagation](https://neuralnetworksanddeeplearning.com/chap2.html). O notebook e a animação são originais: não reproduzem imagens, trechos ou código do livro. [MNIST via Keras](https://keras.io/api/datasets/mnist/) conserva a licença da fonte.

## Notebook

Abra `mnist_digitos_executado.ipynb` em um kernel Python com NumPy, Matplotlib e IPython. O notebook é autossuficiente; baixa o MNIST (cerca de 11 MB) se não encontrar `mnist.npz` ao lado. Execute todas as células. Para o exercício, troque o número de neurônios de 32 para 64 e compare o comportamento; num projeto real, use validação separada para essa escolha.

A versão entregue foi executada, célula por célula, em um kernel Jupyter/IPython em processo. Semente 7, rede 784 → 32 → 10, 12.000 imagens de treino, três épocas, 87,5% em 2.000 imagens separadas. O notebook mostra os mesmos dígitos antes e depois, incluindo erros reais.

## Slidev

O patch aplica-se à base dev 2424c4f56a8a55323557a634702995ab12f88e2d, incluindo os arquivos novos e os dados do componente. Use `git apply --check` antes de aplicar. Não muda Markov, Flappy ou a abertura. Rode `npm run build` para verificar a compilação sem notas de professor. A abertura do navegador automatizado foi bloqueada pelo ambiente; não se afirma teste de interação no navegador. A prévia pública não foi alterada.

A revisão amplia a sequência nos slides 19–22: pesos à mão versus pesos aprendidos; um dígito real atravessando pixels, pontuações, palpite e perda; gradientes no caminho de volta e atualização pelo otimizador; resultados antes/depois com treino, teste e erros reais. O `<BackpropVideo />` permanece no slide 18 e continua apontando para `public/videos/backprop-manim.mp4`. O asset atualizado é o render Manim novo, com 39,000 s e 1280×720.

Para regenerar os JSONs, rode `python treinar_mnist.py --out-dir .` de dentro desta pasta com NumPy instalado.

## Animação Manim

`manim -qm manim_backprop.py BackpropAula` (Manim Community 0.22.1, renderizador Cairo).
A sequência usa números ilustrativos claramente rotulados; o componente no slide seguinte
usa as previsões medidas com MNIST. O MP4 e o pôster ficam em `public/videos/`.
