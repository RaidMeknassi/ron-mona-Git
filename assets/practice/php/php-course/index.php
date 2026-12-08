<?php
// Home page of the include / require lesson
require_once "includes/functions.php";
$title = "Home";
require "includes/header.php";
?>
<h1>Welcome to the Corner Cafe</h1>
<p>Fresh coffee every morning.</p>
<p>Coffee with tax: <?= addTax(2.50) ?></p>
<?php require "includes/footer.php"; ?>
