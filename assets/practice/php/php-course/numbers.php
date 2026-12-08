<?php
$a = 10;
$b = 3;

echo $a + $b, "<br>";    // 13
echo $a - $b, "<br>";    // 7
echo $a * $b, "<br>";    // 30
echo $a / $b, "<br>";    // 3.333...
echo $a % $b, "<br>";    // 1, the remainder
echo 2 + 3 * 4, "<br>";  // 14
echo (2 + 3) * 4, "<br>";// 20

// A small shopping example
$price = 2.50;
$quantity = 3;
$total = $price * $quantity;
echo "Total: " . number_format($total, 2) . "<br>";

$count = 5;
$count++;
$count += 10;
echo $count;             // 16
