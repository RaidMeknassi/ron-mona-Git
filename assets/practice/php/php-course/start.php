<?php
session_start();

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $_SESSION["name"] = trim($_POST["name"] ?? "");
    header("Location: welcome.php");
    exit;
}
?>
<form method="post">
    <label>Your name <input name="name" required></label>
    <button>Start</button>
</form>
