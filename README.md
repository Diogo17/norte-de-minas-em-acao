# Norte de Minas em Ação - Gerador de Stories

Esta é uma aplicação web **estática** (construída apenas com HTML, CSS e JavaScript puros). Ela roda inteiramente no navegador do usuário, o que significa que **não precisa de backend, banco de dados ou servidor complexo** para funcionar.

---

## 🚀 PASSO 1: Subir para o GitHub

O primeiro passo para colocar o site no ar é enviar os arquivos para o GitHub.

1. Abra o **GitHub Desktop** (ou a ferramenta de Git da sua preferência, como o VS Code).
2. Adicione a pasta raiz do projeto (`ELEIÇÃO 2026`) como um novo repositório local.
3. Faça o "Commit" de todos os arquivos.
4. Clique em **Publish Repository** para subir para a sua conta do GitHub.
   *(Deixe o repositório como Público ou Privado, o Render consegue ler ambos).*

---

## 🌐 PASSO 2: Publicar no Render (De graça e online 24h)

**IMPORTANTE:** Como este site usa apenas HTML/CSS/JS, a melhor forma de hospedar no Render é criando um **Static Site** (Site Estático). 
*Vantagens: É 100% gratuito, super rápido de configurar e nunca "dorme" por inatividade (ao contrário da opção Web Service).*

Siga este passo a passo:

1. Acesse o painel do [Render](https://dashboard.render.com/).
2. Clique no botão **New +** (no canto superior direito).
3. Selecione a opção **Static Site** *(Atenção: Não escolha "Web Service")*.
4. Na tela que abrir, conecte sua conta do GitHub e selecione o repositório que você acabou de criar.
5. Preencha as configurações exatamente assim:
   * **Name**: `gerador-norte-de-minas` (ou o nome que preferir)
   * **Branch**: `main` (ou master)
   * **Build Command**: *(Deixe totalmente em branco)*
   * **Publish directory**: `public` *(Atenção: tem que ser a palavra public minúscula, pois é a pasta onde o index.html está)*
6. Clique no botão azul **Create Static Site** no final da página.

Pronto! Em cerca de um minuto, o Render vai gerar um link (ex: `gerador-norte-de-minas.onrender.com`) e o seu site já estará no ar para todo mundo acessar e compartilhar.

---

## 🖼️ PASSO 3: Como atualizar a arte (Moldura)

Quando os designers enviarem a arte oficial com fundo transparente:
1. Salve o arquivo com o nome exato de `william-igor.png`.
2. Substitua o arquivo que está na pasta: `/public/assets/frames/william-igor.png`.
3. (Certifique-se de que a imagem tenha 1080x1920 pixels).
4. Faça um novo "Commit" enviando a alteração para o GitHub.
5. O Render atualizará o site automaticamente em menos de 1 minuto!

---

## 💻 Como testar localmente no seu computador

O **Python** não faz parte do sistema real, ele foi usado apenas como um "quebra-galho" para você conseguir visualizar o site no seu computador sem erros de segurança do navegador.

Para testar no seu PC a qualquer momento:
1. Abra o terminal na pasta `public`.
2. Digite: `python -m http.server 8000`
3. Acesse `http://localhost:8000` no seu navegador.
