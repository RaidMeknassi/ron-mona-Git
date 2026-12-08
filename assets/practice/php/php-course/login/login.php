<?php
session_start();
require "db.php";
require "functions.php";

$error = "";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    csrf_check();
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");
    $stmt->execute(["email" => trim($_POST["email"] ?? "")]);
    $user = $stmt->fetch();

    if ($user && password_verify($_POST["password"] ?? "", $user["password_hash"])) {
        session_regenerate_id(true);
        $_SESSION["user_id"] = $user["id"];
        $_SESSION["email"] = $user["email"];
        header("Location: dashboard.php");
        exit;
    }
    $error = "Wrong email or password.";   // never say which one was wrong
}
?>
<h1>Log in</h1>
<?php if (isset($_GET["registered"])): ?><p style="color:green">Account created. Please log in.</p><?php endif; ?>
<?php if ($error): ?><p style="color:red"><?= e($error) ?></p><?php endif; ?>
<form method="post">
    <input type="hidden" name="csrf" value="<?= csrf_token() ?>">
    <p><label>Email <input type="email" name="email" required></label></p>
    <p><label>Password <input type="password" name="password" required></label></p>
    <button>Log in</button>
</form>
<p>No account yet? <a href="register.php">Sign up</a></p>
