create table customers (
  id serial primary key,
  name text not null,
  email text not null
);

create table products (
  sku text primary key,
  name text not null,
  stock int not null
);

create table orders (
  id serial primary key,
  customer_id int not null references customers(id),
  status text not null,
  promised_at date not null
);

create table order_items (
  order_id int not null references orders(id),
  sku text not null references products(sku),
  quantity int not null,
  primary key (order_id, sku)
);
