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

## Aviso

Projeto de estudo com dados fictícios. Não use em produção sem revisar autenticação, autorização e tratamento de dados pessoais.

## Autor

Wesley Sena, [wesleynogueira.com](https://wesleynogueira.com)