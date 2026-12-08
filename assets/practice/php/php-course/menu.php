<?php
$title = "Menu";
require "includes/header.php";
$drinks = ["Coffee" => 2.50, "Tea" => 2.00, "Juice" => 3.20];
?>
<h1>Menu</h1>
<ul>
<?php foreach ($drinks as $name => $price): ?>
    <li><?= $name ?> - <?= number_format($price, 2) ?></li>
<?php endforeach; ?>
</ul>
<?php require "includes/footer.php"; ?>
