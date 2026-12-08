<?php
require "includes/auth.php";
require "includes/db.php";
require "includes/functions.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    csrf_check();
    $stmt = $pdo->prepare("DELETE FROM notes WHERE id = :id AND user_id = :uid");
    $stmt->execute(["id" => (int)($_POST["id"] ?? 0), "uid" => $_SESSION["user_id"]]);
}
header("Location: notes.php");
exit;
