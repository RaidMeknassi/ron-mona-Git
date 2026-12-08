<?php
$dsn = "mysql:host=localhost;dbname=notes_app;charset=utf8mb4";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];
try {
    $pdo = new PDO($dsn, "root", "", $options);   // use a .env file on a live site
} catch (PDOException $e) {
    error_log($e->getMessage());
    exit("Sorry, the database is not available.");
}
