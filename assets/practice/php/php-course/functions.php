<?php
function sayHello(string $name = "friend"): string {
    return "Hello, $name!";
}

function addTax(float $price, float $rate = 0.2): float {
    return $price * (1 + $rate);
}

echo sayHello("Sara") . "<br>";
echo sayHello() . "<br>";
echo addTax(10) . "<br>";        // 12
echo addTax(10, 0.1) . "<br>";   // 11

// Short arrow function
$double = fn($n) => $n * 2;
echo $double(4);
