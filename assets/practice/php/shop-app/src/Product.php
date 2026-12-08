<?php
namespace App;

class Product
{
    public function __construct(public string $name, private float $price) {}

    public function priceWithTax(): float
    {
        return $this->price * 1.2;
    }
}
