<?php
$hash = password_hash("secret123", PASSWORD_DEFAULT);
echo $hash . "<br>";    // different every time: PHP adds a random salt

var_dump(password_verify("secret123", $hash));   // true
var_dump(password_verify("wrong", $hash));       // false

echo "<br>CSRF token: " . bin2hex(random_bytes(32));
