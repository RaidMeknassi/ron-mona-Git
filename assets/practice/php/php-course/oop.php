<?php
require_once "Product.php";
require_once "Drink.php";

$coffee = new Product("Coffee", 2.50);
$cake = new Product("Cake", 4);

echo $coffee->name . ": " . $coffee->priceWithTax() . "<br>";   // 3
echo $cake->name . ": " . $cake->priceWithTax() . "<br>";       // 4.8

try {
    $coffee->setPrice(-5);
} catch (InvalidArgumentException $e) {
    echo "Error: " . $e->getMessage() . "<br>";
}

$latte = new Drink("Latte", 3.20, "Large");
echo $latte->label() . ": " . $latte->priceWithTax();
