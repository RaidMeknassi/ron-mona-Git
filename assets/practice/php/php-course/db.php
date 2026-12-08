<?php
$dsn = "mysql:host=localhost;dbname=cafe;charset=utf8mb4";
$user = "root";
$pass = "";          // empty on a fresh XAMPP only!

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    error_log($e->getMessage());
    echo "Sorry, the database is not available.";
    exit;
}
