# SMNM · Monitor Internacional

Painel estático do **Seu Mundo Neste Momento**. A amostra editorial revisada em **30/11/2026** reúne 16 registros em dez temas com fontes datadas, confiança, ressalvas e lacunas de verificação. A edição inclui UFOs / UAP, guerras e conflitos, decisões políticas, cinema, games e tecnologia. Os dados ficam em `docs/data.js` e a atualização é manual.

O painel combina filtros de tema, região, data e status. **Revisar depois** marca uma ficha para **Minha lista**. As marcações ficam no navegador e são específicas da URL usada. O painel dispensa dependências e servidor de aplicação.

## Rodar localmente

Na raiz do repositório, execute `python -m http.server 8000 --directory docs` e abra `http://localhost:8000/`.

## Ativar o GitHub Pages

1. Abra **Settings → Pages** no repositório.
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Selecione a branch **main** e a pasta **/docs**. Use **Save**.
4. Quando o Pages terminar, a URL aparecerá em **Settings → Pages**.

Faça isso quando quiser disponibilizar o painel. O GitHub Pages pode servir o conteúdo publicamente mesmo quando o repositório é privado. A disponibilidade da opção depende do plano da conta. Consulte a [documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

A edição privada no Sites oferece acesso autenticado.
