-- SQL from Zero to Hero · Final Project: Build and Query a Shop Database
-- Teacher's answers. Try every task yourself first, then compare.
-- Run in DB Browser for SQLite, in a new database called bookshop.db.
-- Tip: select one block and press Ctrl+Enter to run only that block.

-- ===== Task 1: create the tables =====
PRAGMA foreign_keys = ON;

CREATE TABLE authors (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE books (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  price REAL CHECK (price > 0),
  author_id INTEGER REFERENCES authors(id)
);

CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT,
  email TEXT UNIQUE
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER REFERENCES customers(id),
  book_id INTEGER REFERENCES books(id),
  quantity INTEGER,
  order_date TEXT DEFAULT CURRENT_DATE
);
-- Then click Write Changes.

-- ===== Task 2: insert the data =====
INSERT INTO authors (name) VALUES
  ('Maya Lin'),
  ('Omar Haddad'),
  ('Sara Novak');

INSERT INTO books (title, price, author_id) VALUES
  ('The River Map', 12.50, 1),
  ('Quiet Code', 24.00, 2),
  ('Night Garden', 9.99, 1),
  ('Data for Everyone', 29.00, 2),
  ('Small Steps', 15.00, 3),
  ('Blue Window', 11.00, 3);

INSERT INTO customers (name, city, email) VALUES
  ('Emma', 'London', 'emma@mail.com'),
  ('Liam', 'Paris', 'liam@mail.com'),
  ('Sofia', 'Madrid', 'sofia@mail.com'),
  ('Noah', 'Berlin', 'noah@mail.com'),
  ('Ava', 'Rome', 'ava@mail.com');

INSERT INTO orders (customer_id, book_id, quantity, order_date) VALUES
  (1, 2, 1, '2026-11-02'),
  (1, 4, 1, '2026-11-05'),
  (2, 1, 2, '2026-11-06'),
  (3, 2, 1, '2026-11-08'),
  (3, 3, 1, '2026-11-09'),
  (4, 5, 2, '2026-11-12'),
  (1, 1, 1, '2026-11-15'),
  (5, 2, 1, '2026-11-20');

SELECT * FROM authors;
SELECT * FROM books;
SELECT * FROM customers;
SELECT * FROM orders;

-- ===== Task 3: update and fix =====
-- Safety habit: SELECT with the same WHERE first.
SELECT * FROM books
WHERE id = 1;

UPDATE books
SET price = 14.99
WHERE id = 1;

-- Ava (customer 5) closes her account: orders first, then the customer.
DELETE FROM orders WHERE customer_id = 5;
DELETE FROM customers WHERE id = 5;

-- ===== Task 4: reports with JOINs =====
SELECT o.id, c.name, b.title, a.name AS author
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN books b ON b.id = o.book_id
JOIN authors a ON a.id = b.author_id;

-- Books that were never ordered (answer: Blue Window)
SELECT b.title
FROM books b
LEFT JOIN orders o ON o.book_id = b.id
WHERE o.id IS NULL;

-- ===== Task 5: totals and groups =====
-- Answer: Emma 67.99 (VIP), Sofia 33.99 (regular)
SELECT c.name, SUM(b.price * o.quantity) AS total,
  CASE WHEN SUM(b.price * o.quantity) >= 50 THEN 'VIP'
       WHEN COUNT(*) >= 2 THEN 'regular' ELSE 'new' END AS label
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN books b ON b.id = o.book_id
GROUP BY c.name
HAVING total > 30
ORDER BY total DESC;

-- ===== Task 6: CTEs and window functions =====
WITH book_sales AS (
  SELECT book_id, SUM(quantity) AS sold
  FROM orders GROUP BY book_id
)
SELECT b.title, s.sold,
  RANK() OVER (ORDER BY s.sold DESC) AS rnk
FROM book_sales s JOIN books b ON b.id = s.book_id;

-- Best seller of each author (rn = 1)
WITH book_sales AS (
  SELECT book_id, SUM(quantity) AS sold
  FROM orders GROUP BY book_id
)
SELECT b.title, s.sold,
  ROW_NUMBER() OVER (PARTITION BY b.author_id
                     ORDER BY s.sold DESC) AS rn
FROM book_sales s JOIN books b ON b.id = s.book_id;

-- ===== Task 7: a view and an index =====
CREATE VIEW order_report AS
SELECT o.id, c.name, b.title, a.name AS author
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN books b ON b.id = o.book_id
JOIN authors a ON a.id = b.author_id;

EXPLAIN QUERY PLAN
SELECT * FROM customers
WHERE city = 'Paris';            -- SCAN customers

CREATE INDEX idx_customers_city
ON customers (city);

EXPLAIN QUERY PLAN
SELECT * FROM customers
WHERE city = 'Paris';            -- SEARCH customers USING INDEX idx_customers_city

-- ===== Task 8: a safe transaction =====
BEGIN;
INSERT INTO orders (customer_id, book_id, quantity) VALUES (2, 3, 1);
INSERT INTO orders (customer_id, book_id, quantity) VALUES (2, 5, 1);
COMMIT;

-- A mistake on purpose: book 99 does not exist
BEGIN;
INSERT INTO orders (customer_id, book_id, quantity) VALUES (2, 99, 1);
-- Error: FOREIGN KEY constraint failed
ROLLBACK;

-- ===== Task 9: security thinking (on paper) =====
-- On a MySQL server:
--   GRANT SELECT ON bookshop.order_report TO 'sales_analyst'@'localhost';
-- SQL injection: the web shop must use parameters (?) and never glue
-- what the user types straight into the SQL text.
