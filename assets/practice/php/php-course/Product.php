<?php
class Product
{
    public const TAX_RATE = 0.2;

    public function __construct(
        public string $name,
        private float $price
    ) {
        $this->setPrice($price);
    }

    public function setPrice(float $price): void
    {
        if ($price < 0) {
            throw new InvalidArgumentException("The price cannot be negative.");
        }
        $this->price = $price;
    }

    public function getPrice(): float
    {
        return $this->price;
    }

    public function priceWithTax(): float
    {
        return $this->price * (1 + self::TAX_RATE);
    }
}
