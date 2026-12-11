insert into customers (name, email) values
  ('Mariana Souza', 'mariana@example.com'),
  ('Carlos Lima', 'carlos@example.com')
;

insert into products (sku, name, stock) values
  ('CAN-001', 'Caneta Personalizada', 120),
  ('POS-003', 'Poster A3', 0)
;

insert into orders (customer_id, status, promised_at) values
  (1, 'em_producao', current_date - 6),
  (2, 'em_producao', current_date + 3)
;

insert into order_items (order_id, sku, quantity) values
  (1, 'CAN-001', 50),
  (2, 'POS-003', 5)
;
