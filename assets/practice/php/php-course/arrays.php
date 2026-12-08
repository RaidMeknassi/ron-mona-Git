<?php
$drinks = ["Coffee", "Tea", "Juice"];

echo $drinks[0] . "<br>";      // Coffee, counting starts at 0
$drinks[] = "Water";           // add to the end
$drinks[1] = "Green Tea";      // change a value

echo "<pre>";
print_r($drinks);
echo "</pre>";

echo count($drinks) . " drinks<br>";
echo implode(", ", $drinks) . "<br>";

// Associative array: names (keys) instead of numbers
$customer = ["name" => "Sara", "city" => "London", "age" => 25];
echo $customer["name"] . " lives in " . $customer["city"];
