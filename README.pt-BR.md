# pedidos-agent

🇺🇸 [Read in English](README.md)

Agente de IA em TypeScript que responde perguntas sobre pedidos e estoque consultando um PostgreSQL por meio de tools. Projeto de estudo sobre tool use, MCP e uso seguro de LLMs em operações de backoffice.

## O que ele faz

Tools disponíveis:

| Tool | O que faz |
| --- | --- |
| `get-order` | Busca um pedido pelo id |
| `list-overdue-orders` | Lista pedidos com entrega vencida |
| `check-stock` | Mostra o estoque de um produto |

## Variáveis de ambiente

Copie o `.env.example` para `.env` e preencha os valores:

```bash
cp .env.example .env
```

| Variável | Descrição |
| --- | --- |
| `POSTGRES_USER` | Usuário administrador do Postgres criado pelo docker compose |
| `POSTGRES_PASSWORD` | Senha do usuário administrador |
| `POSTGRES_DB` | Nome do banco. Usado em `db/init/02_roles.sql` |
| `DATABASE_URL` | URL do banco de dados. Usada como somente leitura para `agent_ro` |
| `LLM_BASE_URL` | URL base de uma API compatível com a OpenAI |
| `LLM_API_KEY` | Chave de API do provedor do LLM |
| `LLM_MODEL` | Nome do modelo LLM |
| `MAX_STEPS` | Máximo de passos do agente por pergunta. Padrão: `6` |
| `MAX_TOKENS_BUDGET` | Máximo de tokens por pergunta. Padrão: `20000` |

## Aviso

Projeto de estudo com dados fictícios. Não use em produção sem revisar autenticação, autorização e tratamento de dados pessoais.

## Autor

Wesley Sena, [wesleynogueira.com](https://wesleynogueira.com)