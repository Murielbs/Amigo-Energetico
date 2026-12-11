# Configuração da planilha

1. Crie uma planilha Google. Copie o trecho do endereço que fica entre `/d/` e `/edit`.
2. Abra [script.google.com](https://script.google.com/) e crie um projeto.
3. Cole o conteúdo de `Code.gs` neste diretório no editor. Substitua `COLE_O_ID_DA_PLANILHA_AQUI` pelo trecho copiado e salve.
4. Clique em **Implantar**, depois em **Nova implantação**. Escolha **App da Web**, selecione **Executar como você** e permita acesso a qualquer pessoa.
5. Clique em **Implantar** e copie o endereço que termina em `/exec`.
6. Cole esse endereço entre as aspas em `GOOGLE_SHEETS_URL`, no arquivo `src/config.js`.
7. Publique o site novamente. O formulário estará pronto para receber nomes.

As inscrições aparecem na aba `Inscricoes`, com a data e o nome. O serviço rejeita nomes duplicados e não disponibiliza a lista para os visitantes.

O arquivo `Code.gs` do repositório usa um marcador no lugar do ID real. Substitua-o somente no editor do Apps Script. Não grave o ID real no repositório público.

Não compartilhe sua senha Google. Para concluir a conexão, basta configurar o ID da planilha no Apps Script e o endereço publicado no site.
