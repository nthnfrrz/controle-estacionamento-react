# Residencial Bossa Nova: Controle de Estacionamento em React

Sistema web para controlar as vagas de estacionamento de um condomínio fictício, o Residencial Bossa Nova. Foi desenvolvido como o Desafio 2 da disciplina de Desenvolvimento Web, refazendo em React o sistema criado no Desafio 1 com HTML, CSS e JavaScript.

Desafio 1: https://github.com/nthnfrrz/controle-estacionamento

## Telas

- **Vagas cadastradas** (`/`): mostra em uma tabela todas as reservas feitas, com um botão para remover cada uma.
- **Nova reserva** (`/cadastro`): formulário para cadastrar a reserva de uma vaga. Ao salvar, os dados aparecem no console do navegador e uma mensagem confirma o cadastro.
- **Vagas disponíveis** (`/disponiveis`): mostra quantas vagas estão livres e quais são elas.

## Tecnologias

- React
- React Router, para a navegação entre as páginas
- Vite, para criar e rodar o projeto
- localStorage do navegador, para manter as reservas salvas

O projeto foi criado com o Vite em vez do Create React App porque o Create React App foi descontinuado pela equipe do React e apresenta erros de instalação com a versão atual da biblioteca. Os conceitos utilizados (componentes, props, useState e rotas) são os mesmos.

## Estrutura do projeto

O projeto segue o padrão **MVC** (Model, View, Controller):

```
src/
├── models/
│   └── reservaModel.js        → Model: dados e métodos salvar, listar e remover
├── components/                → View: componentes reutilizáveis
│   ├── Header.jsx
│   ├── FormularioReserva.jsx
│   ├── TabelaReservas.jsx
│   └── CartaoVaga.jsx
├── pages/                     → Controller: páginas com o estado e a lógica de cada tela
│   ├── ListaVagas.jsx
│   ├── CadastroReserva.jsx
│   └── VagasDisponiveis.jsx
├── App.jsx                    → definição das rotas
├── main.jsx                   → ponto de entrada da aplicação
└── index.css                  → estilos
```

- **Model:** cuida dos dados. Guarda as reservas no localStorage e tem as funções de salvar, listar, remover e calcular as vagas livres.
- **View:** os componentes só mostram as informações que recebem por props.
- **Controller:** as páginas guardam o estado com useState, chamam o Model e passam os dados para os componentes.

## Como executar

É necessário ter o Node.js instalado.

1. Clone o repositório:
   ```
   git clone https://github.com/nthnfrrz/controle-estacionamento-react.git
   ```
2. Entre na pasta e instale as dependências:
   ```
   cd controle-estacionamento-react
   npm install
   ```
3. Rode o projeto:
   ```
   npm run dev
   ```
4. Abra no navegador o endereço mostrado no terminal (normalmente http://localhost:5173).

## Observações

- O projeto não tem back-end. As reservas ficam salvas no localStorage do navegador.
- Na primeira vez que o sistema é aberto, ele começa com algumas reservas fictícias.
- O condomínio tem 20 vagas no total.

## Autor

Nathan Ferraz | Análise e Desenvolvimento de Sistemas, SENAI