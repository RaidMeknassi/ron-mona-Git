<?php
require_once "Product.php";

class Drink extends Product
{
    public function __construct(string $name, float $price, private string $size)
    {
        parent::__construct($name, $price);
    }

    public function label(): string
    {
        return $this->name . " (" . $this->size . ")";
    }
}
