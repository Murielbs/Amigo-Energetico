# Publicar o sorteio secreto

O sorteio usa o Apps Script como servidor. O primeiro pedido cria um pareamento completo sem auto-sorteio e guarda o mapa em `PropertiesService`. Cada chamada seguinte recebe somente o resultado do nome enviado. Repetir a chamada para o mesmo nome devolve o mesmo resultado, sem consumir outro participante.

## Ativar

1. Abra o projeto do Apps Script que corresponde ao endereço `/exec` configurado em `src/config.js`.
2. Substitua o conteúdo de `Code.gs` pelo arquivo deste diretório e salve.
3. Publique uma nova versão da implantação do tipo **App da Web**, executada como você e acessível a qualquer pessoa. A implantação deve continuar usando o mesmo endereço `/exec` de `src/config.js`.
4. Publique novamente o site.

A lista está em `src/participants.js` e também em `PARTICIPANTS`, no `Code.gs`; mantenha as duas listas iguais. A lista informada para este sorteio tem 14 pessoas.

O resultado não é gravado na planilha compartilhada nem enviado como mapa ao site. A interface exibe somente o resultado solicitado. Quem tiver acesso de edição ao projeto do Apps Script ainda tem acesso técnico às propriedades do script; por isso, use uma conta de confiança para ser dona da implantação. A tela não tem botão de reinício, para impedir que um novo sorteio altere os resultados já revelados.

O som real de abertura está em `public/sounds/can-opening.ogg`. Crédito: Staile, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Audio_recording_opening_soda_beverage_can.ogg), licenciado sob [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). O áudio pode ser desligado na tela do sorteio.
