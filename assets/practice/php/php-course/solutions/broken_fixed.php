<?php
// The 5 fixes:
// 1. missing ; after the array
// 2. $drnk -> $drink (undefined variable)
// 3. priceWithTx -> priceWithTax (call to undefined function)
// 4. missing ) after 2.00
// 5. one } too many at the end

$drinks = ["Coffee", "Tea", "Juice"];

function priceWithTax($price) {
    return $price * 1.2;
}

echo "<h1>Our drinks</h1>";

foreach ($drinks as $drink) {
    echo "<p>$drink</p>";
}

$total = priceWithTax(2.50) + priceWithTax(2.00);
echo "<p>Total: $total</p>";

if ($total > 5) {
    echo "<p>Big order!</p>";
}
