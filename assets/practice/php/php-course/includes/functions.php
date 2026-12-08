<?php
function addTax(float $price, float $rate = 0.2): float {
    return $price * (1 + $rate);
}

// Escape text before printing it in HTML
function e(?string $text): string {
    return htmlspecialchars($text ?? "", ENT_QUOTES, "UTF-8");
}
