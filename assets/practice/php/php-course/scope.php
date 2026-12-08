<?php
$shop = "Corner Cafe";

function showShop() {
    // $shop from outside is NOT visible here
    $inside = "made inside";
    return $inside;
}

echo showShop() . "<br>";
// echo $inside;   // Warning: Undefined variable $inside

function showShop2(string $shop) {
    return "Shop: $shop";     // pass it in as a parameter
}
echo showShop2($shop);
