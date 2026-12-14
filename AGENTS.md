# tabnews-ai

Implementação do [TabNews](https://www.tabnews.com.br) feita com agentes de IA. O TabNews é um site de conteúdo para quem trabalha com tecnologia.

## Tecnologias

- Next.js (App Router) e React, em JavaScript
- CSS Modules para os estilos
- ESLint e Prettier

## Estrutura

- `app/`: rotas, layouts, componentes e estilos (App Router)
- `app/api/v1/`: rotas da API
- `infra/`: `compose.yaml` do Postgres local e o módulo `database.js` de acesso ao banco
- `tests/integration/`: testes ponta a ponta, que espelham o caminho das rotas (ex.: `tests/integration/api/v1/status/get.test.js`)
- `.agents/skills/`: skills de terceiros para os agentes, registradas no `skills-lock.json`; não edite manualmente
- `.claude/skills/`: links simbólicos para `.agents/skills/`

## Comandos

- `npm install`: instala as dependências
- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera o build de produção
- `npm run start`: serve o build de produção
- `docker compose -f infra/compose.yaml up -d`: sobe o Postgres local, com as credenciais do `.env.development`
- `npm test`: sobe o Postgres (precisa do Docker), gera o build, sobe o servidor de produção, roda os testes do Vitest (`tests/`) e desliga o servidor
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos

## Regras

- Toda rota precisa de um teste ponta a ponta em `tests/integration/`, que faz requisições HTTP ao servidor de verdade e usa o banco de verdade. Não use mocks do servidor nem do banco nesses testes.
