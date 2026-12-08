<?php
// unsafe.php - this login + message page has FOUR security problems.
// Find them and fix them! (Hint: SQL injection, XSS, passwords, CSRF)
// Note: this old page expects a plain "password" column, which is exactly problem number 3.
// Run sql/cafe.sql first. Compare with solutions/unsafe_fixed.php when you are done.
session_start();
require_once "../db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email = $_POST["email"];
    $password = $_POST["password"];

    // Problem? The values are glued into the SQL.
    $sql = "SELECT * FROM users WHERE email = '$email' AND password = '$password'";
    $user = $pdo->query($sql)->fetch();

    if ($user) {
        $_SESSION["user_id"] = $user["id"];
        echo "Welcome back, " . $_POST["email"];
    } else {
        echo "Wrong email or password";
    }
}
?>
<form method="post">
    <input name="email" placeholder="Email">
    <input type="password" name="password" placeholder="Password">
    <button>Log in</button>
</form>
