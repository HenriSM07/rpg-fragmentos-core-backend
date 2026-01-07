# 📬 Collection do Postman - RPG Fragmentos API

## Como Importar

1. Abra o Postman
2. Clique em **Import** (canto superior esquerdo)
3. Selecione o arquivo `RPG_Fragmentos_API.postman_collection.json`
4. A collection será importada com todas as rotas configuradas

## Variáveis de Ambiente

A collection usa as seguintes variáveis:

- `base_url`: URL base da API (padrão: `http://localhost:3000`)
- `access_token`: Token JWT obtido após login (preenchido automaticamente)
- `user_id`: ID do usuário (preenchido automaticamente após login)
- `character_id`: ID do personagem (preenchido automaticamente após criar personagem)

### Configurar Variáveis

1. Clique na collection no Postman
2. Vá na aba **Variables**
3. Ajuste o `base_url` se necessário
4. As outras variáveis são preenchidas automaticamente pelos scripts de teste

## Fluxo de Uso Recomendado

### 1. Autenticação
1. Execute o endpoint **Login** em `🔐 Autenticação`
2. O token será salvo automaticamente na variável `access_token`
3. O `user_id` também será salvo automaticamente

### 2. Criar Personagem
1. Execute **Criar Personagem** em `🎭 Personagens`
2. O `character_id` será salvo automaticamente
3. Use este ID para outras operações

### 3. Operações com Personagens
- Use os endpoints de personagens para listar, atualizar ou deletar

## Scripts Automáticos

A collection inclui scripts que:
- Salvam o `access_token` após login
- Salvam o `user_id` após login
- Salvam o `character_id` após criar personagem

## Endpoints Incluídos

### 🔐 Autenticação
- Login

### 👥 Usuários
- Registrar Usuário
- Listar Todos os Usuários
- Buscar Usuário por ID
- Atualizar Usuário
- Deletar Usuário
- Associar Personagem ao Usuário

### 🎭 Personagens
- Criar Personagem
- Listar Todos os Personagens
- Listar Personagens de um Usuário
- Buscar Personagem por ID
- Atualizar Personagem
- Deletar Personagem

### ℹ️ Sistema
- Hello World
- Informações do Sistema

## Notas

- Todos os endpoints que requerem autenticação usam automaticamente o `access_token`
- Os exemplos de requisição já estão preenchidos com dados de exemplo
- Ajuste os valores conforme necessário para seus testes
