# Sorteio opcional com Apps Script

O site publicado usa o sorteio do Vite com `DRAW_URL` vazio. Ativar o Apps Script gera outro sorteio independente. Mantenha a configuração atual durante a rodada.

O sorteio usa o Apps Script como servidor. O primeiro pedido cria um pareamento completo sem auto-sorteio e guarda o mapa em `PropertiesService`. Cada chamada seguinte recebe somente o resultado do nome enviado. Repetir a chamada para o mesmo nome devolve o mesmo resultado, sem consumir outro participante.

## Ativar

1. Abra o projeto do Apps Script destinado ao sorteio.
2. Substitua o conteúdo de `Code.gs` pelo arquivo deste diretório e salve.
3. Publique uma nova versão da implantação do tipo **App da Web**, executada como você e acessível a qualquer pessoa. Coloque o endereço `/exec` dessa implantação em `DRAW_URL` no arquivo `src/config.js`.
4. Publique novamente o site.

Mantenha as listas em `src/participants.js` e em `PARTICIPANTS` no `Code.gs` iguais. A rodada atual tem 13 pessoas.

O resultado não é gravado na planilha compartilhada nem enviado como mapa ao site. A interface exibe somente o resultado solicitado. Quem tiver acesso de edição ao projeto do Apps Script ainda tem acesso técnico às propriedades do script; por isso, use uma conta de confiança para ser dona da implantação. A tela não tem botão de reinício, para impedir que um novo sorteio altere os resultados já revelados.

O som real de abertura está em `public/sounds/can-opening.ogg`. Crédito: Staile, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Audio_recording_opening_soda_beverage_can.ogg), licenciado sob [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). O áudio pode ser desligado na tela do sorteio.
