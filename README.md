# Cortador de Vídeo / Video Cutter

Site estático que corta vídeos direto no navegador com ffmpeg.wasm. Nada é enviado para servidor.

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

- O motor é o ffmpeg.wasm em modo single-thread (não precisa de cabeçalhos especiais, funciona no GitHub Pages).
- Corte rápido copia os fluxos sem reencodar. Qualidade ou resolução diferentes reencodam e são bem mais lentos.
- O arquivo vendor/core/ffmpeg-core.wasm tem cerca de 31 MB, abaixo do limite de 100 MB do GitHub.

kerum 123
