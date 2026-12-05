-- SQL from Zero to Hero · Lesson 17: Stored Procedures (MySQL)
-- First run shop_mysql.sql. Then run each block below in MySQL Workbench.
USE shop;

-- A first procedure
DELIMITER //
CREATE PROCEDURE get_customers()
BEGIN
  SELECT first_name, city FROM customers ORDER BY first_name;
END //
DELIMITER ;

CALL get_customers();

-- A procedure with an input
DELIMITER //
CREATE PROCEDURE customers_in_city(IN p_city VARCHAR(50))
BEGIN
  SELECT first_name, email FROM customers WHERE city = p_city;
END //
DELIMITER ;

CALL customers_in_city('Paris');

-- A safe order: check stock, then insert and update in one transaction
DELIMITER //
CREATE PROCEDURE place_order(IN p_customer INT, IN p_product INT, IN p_qty INT)
BEGIN
  DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN ROLLBACK; RESIGNAL; END;
  IF (SELECT stock FROM products WHERE id = p_product) < p_qty THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Not enough stock';
  END IF;
  START TRANSACTION;
  INSERT INTO orders (customer_id, product_id, quantity, order_date)
    VALUES (p_customer, p_product, p_qty, CURDATE());
  UPDATE products SET stock = stock - p_qty WHERE id = p_product;
  COMMIT;
END //
DELIMITER ;

CALL place_order(5, 2, 1);

SELECT o.id, c.first_name, p.name, p.stock
FROM orders o JOIN customers c ON c.id = o.customer_id
JOIN products p ON p.id = o.product_id
WHERE o.id = 9;

CALL place_order(5, 2, 500);   -- Error 1644: Not enough stock
