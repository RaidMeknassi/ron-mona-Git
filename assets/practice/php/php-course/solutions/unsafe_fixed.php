<?php
// The 4 fixes:
// 1. SQL injection  -> prepared statement with a placeholder
// 2. Plain passwords -> the table stores password_hash, check with password_verify
// 3. XSS             -> escape output with htmlspecialchars
// 4. CSRF            -> secret token in the session and in the form, compared with hash_equals
// Bonus: session_regenerate_id(true) after a successful login.
session_start();
require_once "../db.php";

if (empty($_SESSION["csrf"])) {
    $_SESSION["csrf"] = bin2hex(random_bytes(32));
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    if (!hash_equals($_SESSION["csrf"], $_POST["csrf"] ?? "")) {
        exit("Invalid request.");
    }

    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");
    $stmt->execute(["email" => $_POST["email"] ?? ""]);
    $user = $stmt->fetch();

    if ($user && password_verify($_POST["password"] ?? "", $user["password_hash"])) {
        session_regenerate_id(true);
        $_SESSION["user_id"] = $user["id"];
        echo "Welcome back, " . htmlspecialchars($user["email"]);
    } else {
        echo "Wrong email or password";
    }
}
?>
<form method="post">
    <input type="hidden" name="csrf" value="<?= $_SESSION["csrf"] ?>">
    <input name="email" placeholder="Email">
    <input type="password" name="password" placeholder="Password">
    <button>Log in</button>
</form>
