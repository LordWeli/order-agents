# pedidos-agent

🇧🇷 [Leia em português](README.pt-BR.md)

A TypeScript AI agent that answers questions about orders and stock by querying PostgreSQL through tools. A study project on tool use, MCP, and safe LLM usage in back-office operations.

## What it does

Available tools:

| Tool | What it does |
| --- | --- |
| `get-order` | Looks up an order by id |
| `list-overdue-orders` | Lists orders past their delivery date |
| `check-stock` | Shows the stock level of a product |

## Environment variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `POSTGRES_USER` | Postgres admin user created by docker compose |
| `POSTGRES_PASSWORD` | Password for the admin user |
| `POSTGRES_DB` | Database name. Used by `db/init/02_roles.sql` |
| `DATABASE_URL` | Connection string used by the app. Used as a read-only role for `agent_ro` |
| `LLM_BASE_URL` | Base URL of an OpenAI-compatible API |
| `LLM_API_KEY` | API key for the LLM provider |
| `LLM_MODEL` | LLM model name |
| `MAX_STEPS` | Maximum agent steps per question. Default: `6` |
| `MAX_TOKENS_BUDGET` | Maximum tokens per question. Default: `20000` |

## Disclaimer

Study project with fictional data. Do not use in production without reviewing authentication, authorization, and personal data handling.

## Author

Wesley Sena, [wesleynogueira.com](https://wesleynogueira.com)