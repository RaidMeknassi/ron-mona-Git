<?php
$age = 20;
$hasTicket = true;

if ($age >= 18 && $hasTicket) {
    echo "Welcome to the concert";
} else {
    echo "Sorry, you cannot come in";
}

echo "<br>";
var_dump(5 == "5");    // true
var_dump(5 === "5");   // false
