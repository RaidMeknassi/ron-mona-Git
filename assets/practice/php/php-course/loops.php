<?php
for ($i = 1; $i <= 5; $i++) {
    echo "Number $i<br>";
}

$count = 3;
while ($count > 0) {
    echo "Countdown: $count<br>";
    $count--;
}

$drinks = ["Coffee", "Tea", "Juice"];
echo "<ul>";
foreach ($drinks as $drink) {
    echo "<li>$drink</li>";
}
echo "</ul>";

$prices = ["Coffee" => 2.50, "Tea" => 2.00];
foreach ($prices as $name => $price) {
    echo "$name: $price<br>";
}
?>

<!-- A tidy way to write loops in HTML -->
<ul>
<?php foreach ($drinks as $drink): ?>
    <li><?= $drink ?></li>
<?php endforeach; ?>
</ul>
