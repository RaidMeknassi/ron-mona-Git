<?php
require_once "db.php";
require_once "includes/functions.php";

$errors = [];
$name = "";
$price = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = trim($_POST["name"] ?? "");
    $price = trim($_POST["price"] ?? "");

    if ($name === "") $errors[] = "Please enter a name.";
    if (filter_var($price, FILTER_VALIDATE_FLOAT) === false || $price < 0) $errors[] = "Please enter a valid price.";

    if (!$errors) {
        $stmt = $pdo->prepare("INSERT INTO products (name, price) VALUES (:name, :price)");
        $stmt->execute(["name" => $name, "price" => $price]);
        header("Location: products.php");   // redirect after POST
        exit;
    }
}
?>
<h1>Add a product</h1>
<?php foreach ($errors as $error): ?><p style="color:red"><?= e($error) ?></p><?php endforeach; ?>
<form method="post">
    <p><label>Name <input name="name" value="<?= e($name) ?>"></label></p>
    <p><label>Price <input name="price" value="<?= e($price) ?>"></label></p>
    <button>Save</button>
</form>
