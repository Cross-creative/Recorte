# Recorte

Site estático que corta vídeos e áudios direto no navegador com ffmpeg.wasm. Nada é enviado para servidor.

## Recursos

- Vídeos e áudios (MP4, WebM, MOV, MKV, MP3, WAV, OGG, M4A, FLAC, AAC, Opus e outros que o navegador leia).
- Linha do tempo com forma de onda, tesoura, dividir, apagar, mover trechos e desfazer.
- Ajuste fino: arraste as bordas de um trecho (ferramenta Selecionar), digite início e fim, ou use `[` e `]` para cortar até o cursor.
- Remover silêncios automaticamente (pausas acima de meio segundo).
- Zoom com Ctrl + roda do mouse, setas andam 1 s (Shift: 0,1 s).
- Saída em MP4, MP3, WAV, M4A (AAC), OGG (Vorbis) ou FLAC.
- Para áudio: qualidade, mono ou estéreo, volume e fades de entrada e saída.
- Vários arquivos podem ser juntados em um só.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie todo o conteúdo desta pasta (index.html, style.css, app.js, vendor/ e .nojekyll).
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
- Exportações de áudio sempre cortam no ponto exato. Arquivos de áudio só exportam em formatos de áudio.
- A forma de onda e a remoção de silêncios usam a decodificação de áudio do navegador (arquivos até 800 MB e 2 horas).
