# RPG Fragmentos - API Core

API backend para gerenciamento de personagens de RPG no estilo **Ordem Paranormal**. Este sistema permite que jogadores e mestres criem, gerenciem e desenvolvam personagens com atributos, habilidades, inventário e características únicas.

## Tecnologias

- **NestJS** - Framework Node.js
- **TypeScript** - Linguagem de programação
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticação com tokens
- **Argon2** - Hash de senhas
- **Swagger** - Documentação interativa da API
- **Class Validator** - Validação de dados

## Configuração

### Pré-requisitos

- Node.js (v18 ou superior)
- MongoDB (local ou remoto)
- npm ou yarn

### Instalação

```bash
npm install
```

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Porta do servidor
PORT=9999

# URL base da API
BASE_URL=http://localhost:9999

# MongoDB
MONGO_URI=mongodb://localhost:27017/dv-rpg

# JWT
JWT_SECRET=seu-secret-jwt-aqui

# Ambiente
NODE_ENV=development
```

### Executar a aplicação

```bash
# Desenvolvimento (watch mode)
npm run start:dev

# Produção
npm run start:prod

# Build
npm run build
```

A API estará disponível em `http://localhost:9999` (ou na porta configurada no `.env`)

## Documentação

### Swagger UI

Acesse a documentação interativa da API em:
```
http://localhost:9999/api/docs
```

### Collection Postman

Importe a collection `RPG_Fragmentos_API.postman_collection.json` no Postman para testar todos os endpoints.

## Estrutura da API

### Autenticação

A API utiliza autenticação JWT. Após realizar login, você receberá um token de acesso que deve ser incluído no header `Authorization: Bearer <token>` em todas as requisições protegidas.

## Mapeamento de Endpoints

### Autenticação

#### POST `/auth/login`
Realiza login do usuário e retorna token JWT.

**Body:**
```json
{
  "email": "usuario@example.com",
  "password": "senha123"
}
```

**Resposta:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "652f8e1b3f4d1c2a8c9e1b3f",
    "email": "usuario@example.com",
    "name": "Nome do Usuário"
  }
}
```

---

### Usuários

#### POST `/users/register`
Registra um novo usuário no sistema.

**Body:**
```json
{
  "name": "Nome Completo",
  "email": "usuario@example.com",
  "password": "senha123"
}
```

#### GET `/users`
Lista todos os usuários cadastrados.

**Autenticação:** Requerida

#### GET `/users/:id`
Busca um usuário específico por ID.

**Autenticação:** Requerida

#### PATCH `/users/:id`
Atualiza dados de um usuário.

**Autenticação:** Requerida

**Body:**
```json
{
  "name": "Novo Nome",
  "email": "novo@example.com"
}
```

#### DELETE `/users/:id`
Remove um usuário do sistema.

**Autenticação:** Requerida

#### POST `/users/:userId/characters/:characterId`
Associa um personagem a um usuário.

**Autenticação:** Requerida

---

### Personagens

#### POST `/characters/:userId`
Cria um novo personagem para um usuário.

**Autenticação:** Requerida

**Body:**
```json
{
  "name": "Arthur Cervero",
  "age": 28,
  "description": "Investigador da Ordem Paranormal",
  "attributes": {
    "strength": 2,
    "vigor": 3,
    "agility": 3,
    "presence": 4,
    "intellect": 5
  },
  "skills": {
    "investigation": 5,
    "occultism": 5,
    "perception": 4,
    "willpower": 4
  },
  "inventory": []
}
```

#### GET `/characters`
Lista todos os personagens do sistema.

**Autenticação:** Requerida

#### GET `/characters/user/:userId`
Lista todos os personagens de um usuário específico.

**Autenticação:** Requerida

#### GET `/characters/id/:id`
Busca um personagem específico por ID.

**Autenticação:** Requerida

#### PATCH `/characters/id/:id`
Atualiza um personagem existente.

**Autenticação:** Requerida

**Body:**
```json
{
  "skills": {
    "combat": 3,
    "perception": 5
  }
}
```

#### DELETE `/characters/id/:id`
Remove um personagem do sistema.

**Autenticação:** Requerida

---

### Inventário

#### POST `/characters/:characterId/inventory`
Adiciona um item ao inventário do personagem.

**Autenticação:** Requerida

**Body:**
```json
{
  "name": "Pistola Glock 17",
  "description": "Pistola semiautomática calibre 9mm",
  "type": "weapon",
  "weight": 0.8,
  "quantity": 1,
  "value": 2500,
  "properties": {
    "damage": "2d6",
    "range": 30,
    "ammo": 17
  }
}
```

**Tipos de itens disponíveis:**
- `weapon` - Armas
- `armor` - Armaduras
- `consumable` - Consumíveis
- `tool` - Ferramentas
- `misc` - Itens diversos
- `artifact` - Artefatos paranormais
- `document` - Documentos
- `other` - Outros

#### GET `/characters/:characterId/inventory`
Lista todos os itens do inventário do personagem.

**Autenticação:** Requerida

#### PATCH `/characters/:characterId/inventory/:itemIndex`
Atualiza um item específico do inventário.

**Autenticação:** Requerida

**Parâmetros:**
- `itemIndex`: Índice do item no inventário (começa em 0)

**Body:**
```json
{
  "quantity": 2,
  "properties": {
    "ammo": 15
  }
}
```

#### DELETE `/characters/:characterId/inventory/:itemIndex`
Remove um item do inventário.

**Autenticação:** Requerida

**Parâmetros:**
- `itemIndex`: Índice do item no inventário (começa em 0)

#### DELETE `/characters/:characterId/inventory`
Limpa todo o inventário do personagem.

**Autenticação:** Requerida

---

### Sistema

#### GET `/helloWorld`
Endpoint de teste para verificar se a API está funcionando.

#### GET `/system-info`
Retorna informações sobre o status e versão da API.

---

## Sistema de Atributos

Os personagens possuem 5 atributos fundamentais (valores de 0 a 5):

- **Força (Strength)**: Capacidade física e poder de combate corpo a corpo
- **Vigor**: Resistência física e capacidade de suportar dano
- **Agilidade**: Velocidade, destreza e reflexos
- **Presença**: Carisma, liderança e capacidade de influenciar outros
- **Intelecto**: Inteligência, conhecimento e capacidade de raciocínio

## Sistema de Habilidades

O sistema inclui uma ampla gama de habilidades que podem ser desenvolvidas (valores de 0 a 5):

### Físicas
- Acrobacias, Atletismo, Furtividade, Reflexos, Iniciativa

### Combatentes
- Combate, Táticas, Fortitude

### Sociais
- Diplomacia, Enganação, Intimidação, Atuação

### Intelectuais
- Investigação, Ciências, Ocultismo, Tecnologia, Medicina

### Especializadas
- Pilotagem, Navegação, Profissão, Religião, Sobrevivência

## Sistema de Inventário

Cada personagem possui um inventário que pode armazenar itens com as seguintes propriedades:

- **name**: Nome do item
- **description**: Descrição detalhada
- **type**: Tipo do item (weapon, armor, consumable, tool, misc, artifact, document, other)
- **weight**: Peso em quilogramas
- **quantity**: Quantidade do item
- **value**: Valor monetário
- **properties**: Propriedades customizadas (objeto JSON)

## Códigos de Status HTTP

- `200` - Sucesso
- `201` - Criado com sucesso
- `400` - Requisição inválida
- `401` - Não autenticado
- `404` - Recurso não encontrado
- `500` - Erro interno do servidor

## Tratamento de Erros

A API retorna erros no seguinte formato:

```json
{
  "statusCode": 400,
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/api/endpoint",
  "method": "POST",
  "message": "Mensagem de erro descritiva"
}
```

## Validação de Dados

Todos os dados de entrada são validados automaticamente usando `class-validator`. A API retorna mensagens de erro descritivas quando os dados não atendem aos requisitos.

## Segurança

- Senhas são hasheadas usando Argon2 antes de serem armazenadas
- Senhas nunca são retornadas nas respostas da API
- Autenticação JWT obrigatória para endpoints protegidos
- Validação de dados em todos os endpoints
- CORS configurado para permitir requisições de qualquer origem

## Estrutura do Projeto

```
src/
├── auth/              # Módulo de autenticação
│   ├── dto/          # DTOs de autenticação
│   └── auth.controller.ts
├── user/              # Módulo de usuários
│   ├── dto/          # DTOs de usuário
│   ├── schemas/      # Schemas do MongoDB
│   └── user.controller.ts
├── characters/        # Módulo de personagens
│   ├── dto/          # DTOs de personagens e itens
│   ├── schemas/      # Schemas do MongoDB
│   ├── characters.controller.ts
│   └── inventory.controller.ts
├── common/           # Recursos compartilhados
│   └── filters/      # Filtros de exceção
├── jwt/              # Estratégia JWT
├── logger.service.ts # Serviço de logging
└── main.ts           # Arquivo principal
```

## Scripts Disponíveis

```bash
# Desenvolvimento
npm run start:dev

# Produção
npm run start:prod

# Build
npm run build

# Testes
npm run test
npm run test:e2e
npm run test:cov

# Linting
npm run lint
```

## Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT.
