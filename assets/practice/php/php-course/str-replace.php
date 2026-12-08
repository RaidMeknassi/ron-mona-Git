<?php
$text = "I like tea. Tea is great.";

echo str_replace("tea", "coffee", $text) . "<br>";
echo str_contains($text, "great") ? "found<br>" : "not found<br>";
echo substr("Hello world", 0, 5) . "<br>";
echo ucwords("hello world") . "<br>";
echo trim("   spaces   ") . "<br>";

$prices = [2.5, 2, 3.2, 4];
echo max($prices) . " " . min($prices) . " " . array_sum($prices) . "<br>";
$cheap = array_filter($prices, fn($p) => $p < 3);
print_r($cheap);
echo "<br>" . round(2.567, 2) . " " . floor(2.9) . " " . ceil(2.1) . "<br>";
echo date("d/m/Y H:i");
