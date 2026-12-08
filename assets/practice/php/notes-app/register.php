<?php
session_start();
require "includes/db.php";
require "includes/functions.php";

$errors = [];
$email = "";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    csrf_check();
    $email = trim($_POST["email"] ?? "");
    $password = $_POST["password"] ?? "";
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Please enter a valid email.";
    if (strlen($password) < 12) $errors[] = "The password needs at least 12 characters.";
    if ($password !== ($_POST["confirm"] ?? "")) $errors[] = "The passwords do not match.";
    if (!$errors) {
        try {
            $stmt = $pdo->prepare("INSERT INTO users (email, password_hash) VALUES (:email, :hash)");
            $stmt->execute(["email" => $email, "hash" => password_hash($password, PASSWORD_DEFAULT)]);
            header("Location: login.php?registered=1");
            exit;
        } catch (PDOException $e) {
            $errors[] = "This email is already used.";
        }
    }
}
require "includes/header.php";
?>
<h1>Sign up</h1>
<?php foreach ($errors as $error): ?><p class="err"><?= e($error) ?></p><?php endforeach; ?>
<form method="post">
    <input type="hidden" name="csrf" value="<?= csrf_token() ?>">
    <input type="email" name="email" placeholder="Email" value="<?= e($email) ?>" required>
    <input type="password" name="password" placeholder="Password (12+ characters)" required>
    <input type="password" name="confirm" placeholder="Confirm password" required>
    <button>Sign up</button>
</form>
<p><a href="login.php">Log in</a></p>
<?php require "includes/footer.php"; ?>
