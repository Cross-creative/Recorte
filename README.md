# Recorte

Site estático que corta vídeos e áudios direto no navegador com ffmpeg.wasm. Nada é enviado para servidor.

## Recursos

- Vídeos e áudios (MP4, WebM, MOV, MKV, MP3, WAV, OGG, M4A, FLAC, AAC, Opus e outros que o navegador leia).
- Imagens (PNG, JPG, GIF, WebP) e textos (título, legenda e outros) como camadas: arraste na tela para posicionar e puxe um canto para redimensionar.
- Painel de propriedades do trecho selecionado: volume, posição, largura, opacidade e, nos textos, fonte, tamanho, cores, contorno, fundo e alinhamento.
- Biblioteca com abas: Mídia e Texto.
- Até 4 faixas, como em um editor: cada faixa aceita vídeo ou som, a de cima fica na frente e os áudios se misturam.
- Arraste os trechos no tempo e entre faixas (com encaixe nas bordas), arraste arquivos da lista para uma faixa, silencie ou oculte cada faixa.
- Linha do tempo com forma de onda, tesoura (corta só a faixa clicada), dividir, apagar, apagar e fechar o espaço e desfazer.
- A pré-visualização mostra a saída: proporção, encaixe ou corte do vídeo, volume, mono e fades, além do tamanho e formato finais.
- Ajuste fino: arraste as bordas de um trecho (ferramenta Selecionar), digite início e fim, ou use `[` e `]` para cortar até o cursor.
- Remover silêncios automaticamente (pausas acima de meio segundo).
- Zoom com Ctrl + roda do mouse, setas andam 1 s (Shift: 0,1 s).
- Saída em MP4, MP3, WAV, M4A (AAC), OGG (Vorbis) ou FLAC.
- Qualidade, resolução, proporção, mono ou estéreo, volume e fades de entrada e saída.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie todo o conteúdo desta pasta (index.html, style.css, app.js, strings.js, vendor/ e .nojekyll).
2. No repositório, abra Settings, depois Pages.
3. Em Build and deployment, escolha "Deploy from a branch", selecione a branch main e a pasta / (root), e salve.
4. Em um ou dois minutos o site aparece em https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/

## Testar localmente

O navegador bloqueia módulos ao abrir o arquivo direto, então use um servidor local:

    python3 -m http.server 8000

Depois abra http://localhost:8000

## Observações

- O motor é o ffmpeg.wasm em modo single-thread (não precisa de cabeçalhos especiais, funciona no GitHub Pages). Se não houver vendor/core, o motor (cerca de 30 MB) é baixado do jsDelivr na primeira exportação.
- Corte rápido de vídeo copia os fluxos sem reencodar. Qualidade ou resolução diferentes reencodam e são bem mais lentos.
- O corte rápido só vale para uma única faixa de vídeo, sem lacunas nem efeitos. Com várias faixas, lacunas, efeitos, outra resolução ou proporção, o vídeo é montado e recodificado (mais lento).
- Exportações de áudio sempre cortam no ponto exato. Sem nenhum vídeo na linha do tempo, só dá para exportar em formatos de áudio.
- A forma de onda e a remoção de silêncios usam a decodificação de áudio do navegador (arquivos até 800 MB e 2 horas).
