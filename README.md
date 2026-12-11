# Amigo Secreto Turbo

Aplicação React da confraternização. A etapa atual recebe inscrições e guarda nomes e datas em uma planilha Google comum. Não usamos banco de dados.

## Conectar a planilha

Siga o passo a passo em [apps-script/README.md](apps-script/README.md). Depois de publicar o serviço, cole o endereço em `GOOGLE_SHEETS_URL`, no arquivo `src/config.js`. Até essa configuração ser feita, o formulário fica desativado e informa que a planilha ainda não foi conectada.

Cada inscrição salva somente o nome e a data. A planilha rejeita nomes duplicados e não mostra a lista aos participantes.

## Executar o site

Instale uma versão recente do Node.js e execute:

```powershell
npm install
npm run dev
```

O Vite informa o endereço local para abrir no navegador. Para gerar os arquivos de publicação, use `npm run build`.

## Publicar no GitHub Pages

O repositório usa uma GitHub Actions para compilar e publicar o site sempre que houver um push para `main`. Em **Settings > Pages**, selecione **GitHub Actions** como origem. O site ficará disponível em `https://murielbs.github.io/Amigo-Energetico/`.

## Próxima etapa

O código do sorteio foi preservado em `src/DrawApp.jsx`. Quando as inscrições terminarem, copie os nomes da planilha para a lista em `src/participants.js` e troque a importação de `App.jsx` para `DrawApp.jsx` em `src/main.jsx`. O sorteio gera pares únicos a partir dessa lista.

## Créditos das imagens

1. Monster Energy: imagens fornecidas pela organização.
2. Red Bull: imagem oficial do produto, [Red Bull Energy Drink](https://www.redbull.com/us-en/energydrink/products/red-bull-energy-drink).
