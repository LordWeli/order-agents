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

## Disclaimer

Study project with fictional data. Do not use in production without reviewing authentication, authorization, and personal data handling.

## Author

Wesley Sena, [wesleynogueira.com](https://wesleynogueira.com)