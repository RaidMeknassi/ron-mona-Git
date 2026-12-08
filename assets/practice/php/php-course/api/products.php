<?php
header("Content-Type: application/json; charset=utf-8");
require_once __DIR__ . "/../db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    try {
        $data = json_decode(file_get_contents("php://input"), true, 512, JSON_THROW_ON_ERROR);
    } catch (JsonException $e) {
        http_response_code(400);
        echo json_encode(["error" => "Invalid JSON"]);
        exit;
    }
    $name = trim($data["name"] ?? "");
    $price = $data["price"] ?? null;
    if ($name === "" || !is_numeric($price)) {
        http_response_code(400);
        echo json_encode(["error" => "name and price are required"]);
        exit;
    }
    $stmt = $pdo->prepare("INSERT INTO products (name, price) VALUES (:name, :price)");
    $stmt->execute(["name" => $name, "price" => $price]);
    http_response_code(201);
    echo json_encode(["id" => (int)$pdo->lastInsertId(), "name" => $name, "price" => $price]);
    exit;
}

if (isset($_GET["id"])) {
    $stmt = $pdo->prepare("SELECT id, name, price FROM products WHERE id = :id");
    $stmt->execute(["id" => $_GET["id"]]);
    $product = $stmt->fetch();
    if ($product === false) {
        http_response_code(404);
        echo json_encode(["error" => "Product not found"]);
        exit;
    }
    echo json_encode($product);
    exit;
}

$products = $pdo->query("SELECT id, name, price FROM products")->fetchAll();
echo json_encode($products, JSON_PRETTY_PRINT);
