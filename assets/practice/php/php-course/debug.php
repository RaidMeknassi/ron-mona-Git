<?php
ini_set("display_errors", 1);
error_reporting(E_ALL);

function total($a, $b) {
    $sum = $a + $b;
    return $sum;
}

$totals = total(5, 7);

// Look inside a variable
var_dump($totals);
echo "<pre>";
print_r([1, 2, 3]);
echo "</pre>";

try {
    throw new Exception("Something expected went wrong");
} catch (Exception $e) {
    error_log($e->getMessage());       // details for you
    echo "Sorry, please try again.";   // friendly for the visitor
}
