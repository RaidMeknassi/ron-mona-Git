<?php
$day = "Friday";

$meal = match ($day) {
    "Monday" => "Soup",
    "Friday" => "Pizza",
    default  => "Salad",
};
echo "Today's meal: $meal<br>";

// The short if
$age = 20;
echo $age >= 18 ? "Adult" : "Child";
