<?php
require_once __DIR__ . "/vendor/autoload.php";   // run "composer install" first

use Carbon\Carbon;
use App\Product;

echo Carbon::now()->addDays(10)->diffForHumans() . "<br>";

$coffee = new Product("Coffee", 2.50);
echo $coffee->name . ": " . $coffee->priceWithTax();
