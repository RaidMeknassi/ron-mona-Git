<?php
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    exit("Use the Delete button.");
}

$stmt = $pdo->prepare("DELETE FROM products WHERE id = :id");   // never forget the WHERE
$stmt->execute(["id" => (int)$_POST["id"]]);

header("Location: products.php");
exit;
