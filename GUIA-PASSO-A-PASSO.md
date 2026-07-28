# Guia completo para finalizar o portfólio

## 1. Preparar o computador

Instale:

- Node.js atualizado;
- Visual Studio Code;
- Git;
- uma conta no GitHub.

Confira no terminal:

```bash
node -v
npm -v
git --version
```

## 2. Abrir este projeto

1. Extraia o arquivo ZIP.
2. Abra o VS Code.
3. Clique em **Arquivo > Abrir Pasta**.
4. Escolha a pasta `portfolio-kelry`.
5. Abra **Terminal > Novo Terminal**.
6. Execute:

```bash
npm install
npm run dev
```

## 3. Entender os arquivos principais

- `src/App.jsx`: textos, links, projetos e estrutura do site.
- `src/styles.css`: aparência, cores, tamanhos e responsividade.
- `src/main.jsx`: inicia a aplicação React.
- `index.html`: título, descrição e configurações para buscadores.
- `public/favicon.svg`: ícone da aba do navegador.
- `.github/workflows/deploy.yml`: publicação automática.

## 4. Ajustar os seus dados

No início de `src/App.jsx`, confira:

- e-mail;
- LinkedIn;
- GitHub;
- tecnologias;
- projetos;
- formação;
- experiência profissional.

Não coloque CPF, RG, endereço completo, data de nascimento ou senhas.

## 5. Melhorar os projetos antes da divulgação

Cada repositório deve ter:

- nome claro;
- descrição;
- README;
- tecnologias utilizadas;
- instruções para executar;
- capturas de tela;
- commits organizados;
- arquivo `.gitignore`;
- nenhum dado secreto no código.

## 6. Adicionar imagens reais dos projetos

1. Crie `public/projetos`.
2. Coloque imagens como:

```text
public/projetos/manvielle.png
public/projetos/pokedex.png
public/projetos/barbearia.png
```

3. Depois substitua o bloco visual de cada cartão por uma tag `<img>` apontando para a imagem.
4. Use imagens horizontais, nítidas e sem informações pessoais.

## 7. Criar um repositório para o portfólio

No GitHub:

1. Clique em **New repository**.
2. Nome: `portfolio-kelry`.
3. Deixe público.
4. Não marque a criação automática de README, pois o projeto já possui um.
5. Clique em **Create repository**.

No terminal do projeto:

```bash
git init
git add .
git commit -m "feat: criação do portfólio profissional"
git branch -M main
git remote add origin https://github.com/manuvieco/portfolio-kelry.git
git push -u origin main
```

## 8. Publicar

1. Abra o repositório no GitHub.
2. Vá em **Settings**.
3. Clique em **Pages**.
4. Em **Source**, escolha **GitHub Actions**.
5. Vá à aba **Actions** e confira o andamento.
6. O endereço publicado aparecerá nas configurações do Pages.

## 9. Atualizar depois

Sempre que fizer uma mudança:

```bash
git add .
git commit -m "style: melhoria visual do portfólio"
git push
```

A publicação será atualizada automaticamente.

## 10. Checklist profissional

- [ ] Todos os textos estão corretos.
- [ ] Os links abrem em uma nova aba.
- [ ] O e-mail funciona.
- [ ] O site está bom no celular.
- [ ] Os repositórios possuem README.
- [ ] Os projetos não contêm senhas.
- [ ] Não existem links genéricos ou quebrados.
- [ ] A bio do GitHub combina com o portfólio.
- [ ] O LinkedIn possui o link do portfólio.
- [ ] O currículo possui o link do GitHub e do portfólio.
