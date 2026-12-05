-- SQL from Zero to Hero · the shop database for MySQL (lessons 17 Stored Procedures and 19 Database Security)
-- Open MySQL Workbench, connect as root, paste this file into a query tab and click the lightning icon.
DROP DATABASE IF EXISTS shop;
CREATE DATABASE shop;
USE shop;

CREATE TABLE customers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  city VARCHAR(50),
  email VARCHAR(100)
);
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0
);
CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  customer_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  order_date DATE NOT NULL,
  FOREIGN KEY (customer_id) REFERENCES customers(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO customers (id, first_name, last_name, city, email) VALUES
  (1, 'Emma', 'Brown', 'London', 'emma.brown@mail.com'),
  (2, 'Liam', 'Smith', 'Paris', 'liam.smith@mail.com'),
  (3, 'Sofia', 'Rossi', 'Rome', 'sofia.rossi@mail.com'),
  (4, 'Noah', 'Weber', 'Berlin', 'noah.weber@mail.com'),
  (5, 'Mia', 'Garcia', 'Madrid', 'mia.garcia@mail.com'),
  (6, 'Lucas', 'Martin', 'Paris', 'lucas.martin@mail.com'),
  (7, 'Amira', 'Haddad', 'Dubai', 'amira.haddad@mail.com'),
  (8, 'Omar', 'Khan', 'London', 'omar.khan@mail.com');

INSERT INTO products (id, name, price, stock) VALUES
  (1, 'Laptop', 899.00, 12),
  (2, 'Mouse', 19.99, 150),
  (3, 'Keyboard', 49.50, 80),
  (4, 'Monitor', 189.00, 25),
  (5, 'USB Cable', 6.99, 300),
  (6, 'Headphones', 59.00, 40);

INSERT INTO orders (id, customer_id, product_id, quantity, order_date) VALUES
  (1, 1, 1, 1, '2026-11-02'),
  (2, 2, 2, 2, '2026-11-03'),
  (3, 1, 5, 3, '2026-11-05'),
  (4, 4, 4, 1, '2026-11-08'),
  (5, 6, 3, 1, '2026-11-09'),
  (6, 3, 6, 2, '2026-11-12'),
  (7, 8, 2, 1, '2026-11-15'),
  (8, 2, 4, 1, '2026-11-20');
