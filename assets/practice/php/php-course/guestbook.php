<?php
require_once "includes/functions.php";
$file = "guestbook.txt";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $text = trim($_POST["text"] ?? "");
    if ($text !== "") {
        $line = date("Y-m-d H:i") . " | " . str_replace("\n", " ", $text) . "\n";
        file_put_contents($file, $line, FILE_APPEND | LOCK_EX);
    }
    header("Location: guestbook.php");
    exit;
}

$messages = file_exists($file) ? file($file, FILE_IGNORE_NEW_LINES) : [];
?>
<h1>Guestbook</h1>
<form method="post">
    <input name="text" placeholder="Write a message" required>
    <button>Post</button>
</form>
<?php foreach (array_reverse($messages) as $m): ?>
    <p><?= e($m) ?></p>
<?php endforeach; ?>
