-- SQL from Zero to Hero · Lesson 19: Database Security and Permissions (MySQL)
-- First run shop_mysql.sql. Run these as root in MySQL Workbench.
-- Pick your own strong password instead of the example one.

CREATE USER 'nina'@'localhost'
  IDENTIFIED BY 'S3cure!Pass-2026';

-- Least privilege: read one table only
GRANT SELECT ON shop.customers TO 'nina'@'localhost';
SHOW GRANTS FOR 'nina'@'localhost';

-- Take it away again
REVOKE SELECT ON shop.customers FROM 'nina'@'localhost';

-- Roles: a job badge with permissions
CREATE ROLE analyst;
GRANT SELECT ON shop.* TO analyst;
GRANT analyst TO 'nina'@'localhost';
SET DEFAULT ROLE analyst TO 'nina'@'localhost';

-- A view that hides columns (no email)
CREATE VIEW shop.customer_public AS
  SELECT first_name, city FROM shop.customers;
GRANT SELECT ON shop.customer_public TO 'nina'@'localhost';

-- When someone leaves for good
-- DROP USER 'nina'@'localhost';
