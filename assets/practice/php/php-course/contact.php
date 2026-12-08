<?php
require_once "includes/functions.php";

$errors = [];
$name = "";
$email = "";
$message = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Step one: clean
    $name = trim($_POST["name"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $message = trim($_POST["message"] ?? "");

    // Step two: collect errors
    if ($name === "") {
        $errors[] = "Please enter your name.";
    } elseif (mb_strlen($name) > 50) {
        $errors[] = "Your name is too long.";
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Please enter a valid email.";
    }
    if (mb_strlen($message) < 10) {
        $errors[] = "Your message needs at least 10 characters.";
    }

    // Step three: decide
    if (!$errors) {
        echo "<p>Thank you, " . e($name) . "! We got your message.</p>";
        exit;
    }
}
?>
<?php foreach ($errors as $error): ?>
    <p style="color:red"><?= e($error) ?></p>
<?php endforeach; ?>

<form action="contact.php" method="post">
    <p><label>Name <input name="name" value="<?= e($name) ?>" required></label></p>
    <p><label>Email <input type="email" name="email" value="<?= e($email) ?>" required></label></p>
    <p><label>Message <textarea name="message" required><?= e($message) ?></textarea></label></p>
    <button>Send</button>
</form>
