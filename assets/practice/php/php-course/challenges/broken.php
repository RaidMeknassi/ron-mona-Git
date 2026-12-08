<?php
// broken.php - this file has FIVE bugs. Find and fix them all!
// Tip: read each error message, then check that line AND the line before.

$drinks = ["Coffee", "Tea", "Juice"]

function priceWithTax($price) {
    return $price * 1.2;
}

echo "<h1>Our drinks</h1>";

foreach ($drinks as $drink) {
    echo "<p>$drnk</p>";
}

$total = priceWithTx(2.50) + priceWithTax(2.00;
echo "<p>Total: $total</p>";

if ($total > 5) {
    echo "<p>Big order!</p>";
}
}
