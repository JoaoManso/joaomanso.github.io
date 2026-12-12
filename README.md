# Página pessoal de JoaoManso

Cartão de visita digital para o trabalho do curso de Tecnologia de Sistemas para Internet.

Endereço de publicação: https://joaomanso.github.io/

## Arquivos

- `index.html`: apresentação, interesses pessoais, conhecimentos, formação, objetivos e contato.
- `style.css`: cores, tipografia e personalização visual.
- `script.js`: fechamento do menu para celular e cópia do e-mail com retorno visual.
- `assets/bootstrap.min.css`: Bootstrap 5.3.9, guardado localmente para não depender de um CDN.
- `assets/bootstrap.bundle.min.js`: componentes interativos do Bootstrap 5.3.9.
- `assets/favicon.svg`: ícone da aba do navegador.
- `assets/foto-perfil.jpg`: foto fornecida pelo autor, usada no cartão de apresentação.
- `.nojekyll`: permite publicar os arquivos estáticos diretamente.

O site usa HTML, CSS, JavaScript e Bootstrap. Não precisa de instalação, compilação ou banco de dados. Abra `index.html` em um navegador para visualizar. A cópia automática do e-mail funciona quando o navegador permite acesso à área de transferência, normalmente em HTTPS ou localhost. Se estiver indisponível, um aviso orienta a cópia manual.

## Componentes e organização

- Navbar responsiva com menu expansível para celular.
- Cards e badges para agrupar as tecnologias estudadas.
- Cards de interesses pessoais com links sobre O Senhor dos Anéis e Duna na Wikipédia. O item Rock abre o vídeo oficial de Enter Sandman, do Metallica, no YouTube; Folk abre I've Just Seen a Face, dos Beatles, também no YouTube.
- List group com informações da graduação.
- Accordion para os interesses profissionais, a escolha do curso e as perspectivas futuras.
- Toast para confirmar a cópia do e-mail ou explicar uma falha.

Os componentes compartilham a mesma paleta de verde, os mesmos espaçamentos e o mesmo estilo de tipografia. A navegação e os painéis permanecem disponíveis sem JavaScript por meio de estilos de fallback.

## Personalizar

O título provisório é **JoaoManso**. Para mudar o nome, edite o `<title>` e os textos de apresentação no `index.html`. Os comentários indicam os trechos principais. As iniciais estão na marca de navegação e em `assets/favicon.svg`.

O texto de apresentação usa as informações fornecidas pelo autor: origem no Rio de Janeiro, 2º período do curso na UTFPR, campus Toledo, e interesse em backend. A seção de conhecimentos lista HTML, CSS, JavaScript, Bash Script e Python como tecnologias estudadas, sem atribuir um nível de domínio. O contato por e-mail abre o aplicativo de e-mail do visitante.

Para mudar a aparência, edite as variáveis no início de `style.css`. Os links apontam para o perfil público `https://github.com/JoaoManso`.

## Publicar no repositório existente

1. Entre em https://github.com/JoaoManso/joaomanso.github.io com sua conta.
2. Na aba **Code**, escolha **Add file → Upload files**.
3. Envie os arquivos desta pasta para a raiz do repositório. Arraste também a pasta `assets`, preservando sua estrutura. O `index.html` precisa ficar na raiz, sem uma pasta `site-pessoal` envolvendo os arquivos.
4. Confirme em **Commit changes** na branch `main`.
5. Se necessário, em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta **/ (root)** e salve. Como seu endereço já está ativo, essa configuração pode já estar pronta.
6. Aguarde a publicação e abra https://joaomanso.github.io/. A primeira atualização pode levar alguns minutos; se necessário, atualize a página com `Ctrl + F5`.

Para entregar o trabalho, envie o endereço do site publicado, não o endereço do repositório.

## Referências

- [Documentação oficial do GitHub Pages](https://docs.github.com/pt/pages/quickstart)
- [Documentação oficial do Bootstrap](https://getbootstrap.com/docs/5.3/getting-started/introduction/)

Bootstrap é distribuído sob a licença MIT, preservada no cabeçalho do arquivo original.
