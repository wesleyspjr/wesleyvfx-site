# VÍDEOS DE PRÉVIA DOS PROJETOS (loop dos cards)

Cada projeto em src/data/projectsConfig.json usa:
- public/projects/mp4/<id>.mp4      → vídeo curto em loop
- public/projects/posters/<id>.jpg  → imagem mostrada antes do vídeo carregar

### Recomendações técnicas
- Resolução: 1280x720 (720p)
- Codec: H.264 (.mp4), sem áudio
- Duração: 4 a 10 segundos em loop
- Tamanho: idealmente até 3 MB por vídeo
- Não use GIF: um GIF pesa 10 a 20 vezes mais que o MP4 equivalente

### Converter com ffmpeg (vídeo + poster)
ffmpeg -i ORIGINAL.mov -vf "scale=1280:-2,fps=25,format=yuv420p" -c:v libx264 -preset veryfast -crf 24 -movflags +faststart -an meu-projeto.mp4
ffmpeg -ss 1 -i meu-projeto.mp4 -frames:v 1 -q:v 5 ../posters/meu-projeto.jpg
