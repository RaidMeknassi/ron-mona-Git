<?php
$prices = ["Coffee" => 2.50, "Tea" => 2, "Juice" => 3.20];
echo "Tea costs " . $prices["Tea"] . "<br>";

// Arrays inside arrays
$products = [
    ["name" => "Coffee", "price" => 2.50],
    ["name" => "Tea",    "price" => 2.00],
];
echo $products[1]["name"] . "<br>";

sort($prices);
echo "<pre>";
print_r($prices);
echo "</pre>";
echo in_array(2, $prices) ? "There is a drink for 2" : "No drink for 2";
