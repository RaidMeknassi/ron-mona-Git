<?php
$first = "Sara";
$last = "Ali";

$full = $first . " " . $last;      // joining strings
echo $full . "<br>";

$greeting = "Hello";
$greeting .= ", world";             // adding to a string
echo $greeting . "<br>";

echo "Double quotes: Hi $first<br>";
echo 'Single quotes: Hi $first<br>';

echo strlen($full) . "<br>";        // length in bytes
echo strtoupper($full) . "<br>";
echo strtolower($full) . "<br>";
echo ucfirst("coffee") . "<br>";
echo str_replace("Ali", "Khan", $full) . "<br>";
