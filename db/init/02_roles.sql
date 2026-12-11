create role agent_ro login password 'agent_ro';
grant connect on database pedidos to agent_ro;
grant usage on schema public to agent_ro;
grant select (id, name) on customers to agent_ro;
grant select on products, orders, order_items to agent_ro;
