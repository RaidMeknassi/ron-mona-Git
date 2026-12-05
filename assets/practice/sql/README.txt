SQL from Zero to Hero · practice files
======================================
Free tools: DB Browser for SQLite (sqlitebrowser.org) and, for lessons 17 and 19, MySQL Server + MySQL Workbench (dev.mysql.com).

shop.db                       The shop database used in most lessons (customers, products, orders, accounts).
                              Open it with DB Browser for SQLite > Open Database. Keep a copy, so you can start fresh any time.
shop_big.db                   Lesson 20 Query Tuning: the same shop with 1,000,000 orders (customer 42 has 5 orders).
shop_mysql.sql                Lessons 17 and 19: creates the shop database in MySQL.
17_stored_procedures.sql      Lesson 17: every procedure from the lesson.
19_database_security.sql      Lesson 19: users, GRANT, REVOKE, roles and a view.
21_final_project_bookshop_solution.sql     Lesson 21 Final Project: my answers. Do each task yourself first!

Which lesson uses what
  02-16, 18  shop.db
  17, 19     shop_mysql.sql + the lesson file (MySQL Workbench)
  20         shop_big.db
  21         start with an empty bookshop.db, then compare with 21_final_project_bookshop_solution.sql
