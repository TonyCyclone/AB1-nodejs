# AB2-nodejs

Este projeto é um protótipo de uma aplicação web para gerenciamento de empréstimos de livros, desenvolvida como avaliação 1 e 2 da disciplina de Programação WEB 1 da UFAL.

# Nota

Os textos abaixo se encontram desatualizados no momento, pois as alterações entre a versão da AB1 e da AB2 não foram documentadas aqui ainda, estando registradas apenas através do histórico de commits.

Em suma as alterações giram em torno da adição da funcionalidade de Empréstimos de livros.

## Objetivos

- Explorar a criação de um sistema web para gerenciamento de uma biblioteca, fazendo o controle do empréstimos de livros, isto é, mantendo registro dos livros que estão disponíveis na biblioteca, dos clientes da biblioteca e dos empréstimos feitos por estes, registrando data e hora do empréstimo, prazo de devolução, e data devolução, além do preço cobrado e se já foi pago ou não.
- Espera-se que, uma vez finalizado, esse projeto possa servir como ferramenta única de gerenciamento dos livros da biblioteca, facilitando o controle da mesma, melhorando a vida do/a bibliotecário(a/e) que o use. Em especial por se tratar de um site que possa ser usado em qualquer dispositivo com acesso a um navegador
- Espera-se também que o projeto seja de de fácil expansão em branches separadas, e de fácil remodelamento para aplicação em outros ramos de negócios através de sua branch principal

## Tecnologias Utilizadas

- **Node.js**  
  Plataforma para execução do backend em JavaScript.

- **Express**  
  Framework para criação de APIs REST no Node.js.

- **better-sqlite3**  
  Banco de dados leve e embutido, utilizado para persistência dos dados dos livros.

- **React**  
  Biblioteca JavaScript para construção da interface do usuário no frontend.

- **Vite**  
  Ferramenta de build e desenvolvimento rápido para projetos React.

- **Fetch API**  
  Utilizada para comunicação entre frontend e backend via requisições HTTP.

- **CSS**  
  Estilização dos componentes e páginas da aplicação.

Essas tecnologias foram escolhidas por sua simplicidade, eficiência e ampla adoção em projetos web modernos.

## Estrutura do Projeto

- **server/**  
  Backend em Node.js usando Express. Gerencia rotas de inserção e consulta de livros, além de manipular o banco de dados SQLite.
  - `index.js`: Arquivo principal do servidor.
  - `db/`: Scripts SQL e banco de dados.
    - `database.db`: Banco de dados SQLite.
    - `model.sql`: modelo do banco.
    - `inserts.sql`: modelos de inserts para testes
    - `statements.jsx`: Funções para manipulação do banco.

- **client/**  
  Frontend em React, com componentes para cadastro e exibição de livros.
  - `src/components/`: Componentes reutilizáveis.
    - `LivroForm/`: Formulário para cadastro de livros.
    - `DataTable/`: Tabela para exibição dos livros cadastrados.
    - `Navbar/`: Menu horizontal de navegação.

## Como executar

### Backend

1. Acesse a pasta `server/`.
2. Instale as dependências:
   ```
   npm install
   ```
3. Inicie o servidor:
   ```
   node index.js
   ```
   O servidor estará disponível em `http://localhost:3000`.

### Frontend

1. Acesse a pasta `client/`.
2. Instale as dependências:
   ```
   npm install
   ```
3. Inicie o frontend:
   ```
   npm run dev
   ```
   O frontend estará disponível em `http://localhost:5173`.

## Funcionalidades

- Cadastro de livros com título, autor, editora, preço e estoque.
- Visualização dos livros cadastrados em tabela.
- Integração entre frontend e backend via API REST.
- Banco de dados persistente em SQLite.

## Observações

- Certifique-se de que o backend esteja rodando antes de acessar o frontend.
- O CORS está configurado para permitir requisições do frontend local.

## Melhorias para próximas atualizações
- fazer a função de carregar as tabelas também ligar o banco de dados no servidor (por padrão está ligado assim que o servidor liga)
    - além de fazê-la executar assim que o site for ligado
        - então fazer as páginas de controle de tabelas aparecerem só após as tabelas serem ligadas
    - adicionar botão para desligar o banco de dados e o servidor de forma seguras
- adicionar controle para tabelas de Clientes e Empréstimos
    - adicionando também funcionalidades de alteração das tabelas
    - adicionando opções de navegação no menu topbar
- realizar sanitização dos inputs de dados
- retrabalhar botões de submit dos forms para serem desabilitados até que servidor responda que a inserção foi feita
    - além de já recarregar as tabelas
- adicionar campo de id nas tabelas
- fazer as mensagens de feedback sumirem depois de um tempo
- tornar as tabelas interativas

## Licença

Projeto acadêmico, uso livre para fins educacionais.