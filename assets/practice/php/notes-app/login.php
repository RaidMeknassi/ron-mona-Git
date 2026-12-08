<?php
session_start();
require "includes/db.php";
require "includes/functions.php";

$error = "";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    csrf_check();
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");
    $stmt->execute(["email" => trim($_POST["email"] ?? "")]);
    $user = $stmt->fetch();
    if ($user && password_verify($_POST["password"] ?? "", $user["password_hash"])) {
        session_regenerate_id(true);
        $_SESSION["user_id"] = $user["id"];
        header("Location: notes.php");
        exit;
    }
    $error = "Wrong email or password.";
}
require "includes/header.php";
?>
<h1>Log in</h1>
<?php if (isset($_GET["registered"])): ?><p>Account created. Please log in.</p><?php endif; ?>
<?php if ($error): ?><p class="err"><?= e($error) ?></p><?php endif; ?>
<form method="post">
    <input type="hidden" name="csrf" value="<?= csrf_token() ?>">
    <input type="email" name="email" placeholder="Email" required>
    <input type="password" name="password" placeholder="Password" required>
    <button>Log in</button>
</form>
<p><a href="register.php">Sign up</a></p>
<?php require "includes/footer.php"; ?>
