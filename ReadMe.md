# Champions League API

API REST desenvolvida com Node.js, TypeScript e Express para gerenciamento de clubes e jogadores da UEFA Champions League.

O projeto foi criado com o objetivo de praticar conceitos fundamentais de desenvolvimento backend, incluindo arquitetura em camadas, operações CRUD, tipagem estática com TypeScript e construção de APIs REST utilizando Express.

# Tecnologias Utilizadas

* Node.js
* TypeScript
* Express.js
* CORS
* TSX
* TSUP

# Sobre o Projeto

A Champions League API permite o gerenciamento de clubes e jogadores através de endpoints REST.

A aplicação disponibiliza operações para:

* Consultar jogadores
* Consultar clubes
* Cadastrar jogadores
* Atualizar jogadores
* Remover jogadores

Todos os dados são retornados em formato JSON para consumo por aplicações frontend ou outros serviços.

# Arquitetura

A aplicação segue uma arquitetura em camadas baseada na separação de responsabilidades.

![Arquitetura da aplicação](/docs/arch/arch.svg)

### Routes

* Definem os endpoints da aplicação e direcionam as requisições para os controllers.

### Controllers

* Recebem as requisições HTTP, capturam parâmetros e retornam respostas.

### Services

* Contêm as regras de negócio da aplicação.

### Repositories

* Responsáveis pelo acesso aos dados.

# Instalação

Clone o repositório:

```bash
git clone <url-do-repositorio>
```

Entre na pasta do projeto:

```bash
cd api-champions-league
```

Instale as dependências:

```bash
npm install
```

# Executando o Projeto

## Desenvolvimento

```bash
npm run start:dev
```

## Modo Watch

```bash
npm run start:watch
```

## Gerar Build

```bash
npm run dist
```

## Executar Build

```bash
npm run start:dist
```

# Endpoints

## Clubes

### Listar clubes

```http
GET /clubs
```

### Buscar clube por ID

```http
GET /clubs/:id
```

---

## Jogadores

### Listar jogadores

```http
GET /players
```

### Buscar jogador por ID

```http
GET /players/:id
```

### Cadastrar jogador

```http
POST /players
```

Exemplo:

```json
{
  "name": "Kylian Mbappé",
  "club": "Real Madrid",
  "nationality": "France",
  "position": "Forward"
}
```

---

### Atualizar jogador

```http
PATCH /players/:id
```

---

### Remover jogador

```http
DELETE /players/:id
```

---

# Exemplo de Resposta

```json
{
  "id": 1,
  "name": "Lionel Messi",
  "club": "Paris Saint-Germain",
  "nationality": "Argentina",
  "position": "Forward",
  "statistics": {
    "Overall": 93,
    "Pace": 85,
    "Shooting": 94,
    "Passing": 91,
    "Dribbling": 95,
    "Defending": 38,
    "Physical": 65
  }
}
```

---

# Conceitos Praticados

* APIs REST
* CRUD
* Node.js
* Express
* TypeScript
* Arquitetura em Camadas
* Separação de Responsabilidades
* HTTP Status Codes
* JSON
* Async/Await
* CORS

---

# Melhorias Futuras

* Integração com banco de dados
* Autenticação JWT
* Swagger/OpenAPI
* Testes automatizados
* Paginação
* Filtros avançados
* Docker

---

# Autora

Desenvolvido por Letícia Vitória como projeto de estudos em desenvolvimento backend com Node.js, TypeScript e Express.
