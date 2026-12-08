<?php
require_once "db.php";
require_once "includes/functions.php";

$q = trim($_GET["q"] ?? "");
if ($q !== "") {
    $stmt = $pdo->prepare("SELECT * FROM products WHERE name LIKE :q ORDER BY name");
    $stmt->execute(["q" => "%" . $q . "%"]);
} else {
    $stmt = $pdo->query("SELECT * FROM products ORDER BY name");
}
$products = $stmt->fetchAll();
?>
<h1>Products</h1>
<form method="get">
    <input name="q" value="<?= e($q) ?>" placeholder="Search">
    <button>Search</button>
</form>
<p><a href="add_product.php">Add a product</a></p>
<table border="1" cellpadding="6">
    <tr><th>Name</th><th>Price</th><th></th></tr>
    <?php foreach ($products as $p): ?>
    <tr>
        <td><?= e($p["name"]) ?></td>
        <td><?= number_format($p["price"], 2) ?></td>
        <td>
            <a href="edit_product.php?id=<?= $p["id"] ?>">Edit</a>
            <form action="delete_product.php" method="post" style="display:inline"
                  onsubmit="return confirm('Delete this product?')">
                <input type="hidden" name="id" value="<?= $p["id"] ?>">
                <button>Delete</button>
            </form>
        </td>
    </tr>
    <?php endforeach; ?>
</table>
