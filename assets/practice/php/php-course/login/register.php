<?php
session_start();
require "db.php";
require "functions.php";

$errors = [];
$email = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    csrf_check();
    $email = trim($_POST["email"] ?? "");
    $password = $_POST["password"] ?? "";
    $confirm = $_POST["confirm"] ?? "";

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Please enter a valid email.";
    if (strlen($password) < 12) $errors[] = "The password needs at least 12 characters.";
    if ($password !== $confirm) $errors[] = "The passwords do not match.";

    if (!$errors) {
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = :email");
        $stmt->execute(["email" => $email]);
        if ($stmt->fetch()) {
            $errors[] = "This email is already used.";
        }
    }

    if (!$errors) {
        try {
            $stmt = $pdo->prepare("INSERT INTO users (email, password_hash) VALUES (:email, :hash)");
            $stmt->execute(["email" => $email, "hash" => password_hash($password, PASSWORD_DEFAULT)]);
            header("Location: login.php?registered=1");
            exit;
        } catch (PDOException $e) {
            $errors[] = "This email is already used.";   // the UNIQUE index stopped a duplicate
        }
    }
}
?>
<h1>Sign up</h1>
<?php foreach ($errors as $error): ?><p style="color:red"><?= e($error) ?></p><?php endforeach; ?>
<form method="post">
    <input type="hidden" name="csrf" value="<?= csrf_token() ?>">
    <p><label>Email <input type="email" name="email" value="<?= e($email) ?>" required></label></p>
    <p><label>Password <input type="password" name="password" required></label></p>
    <p><label>Confirm password <input type="password" name="confirm" required></label></p>
    <button>Sign up</button>
</form>
<p>Already have an account? <a href="login.php">Log in</a></p>
