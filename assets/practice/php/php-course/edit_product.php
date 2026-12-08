<?php
require_once "db.php";
require_once "includes/functions.php";

$id = (int)($_GET["id"] ?? $_POST["id"] ?? 0);
$stmt = $pdo->prepare("SELECT * FROM products WHERE id = :id");
$stmt->execute(["id" => $id]);
$product = $stmt->fetch();
if (!$product) {
    exit("Product not found");
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $stmt = $pdo->prepare("UPDATE products SET name = :name, price = :price WHERE id = :id");
    $stmt->execute([
        "name"  => trim($_POST["name"]),
        "price" => (float)$_POST["price"],
        "id"    => $id,
    ]);
    header("Location: products.php");
    exit;
}
?>
<h1>Edit product</h1>
<form method="post">
    <input type="hidden" name="id" value="<?= $product["id"] ?>">
    <p><label>Name <input name="name" value="<?= e($product["name"]) ?>"></label></p>
    <p><label>Price <input name="price" value="<?= e($product["price"]) ?>"></label></p>
    <button>Save</button>
</form>
