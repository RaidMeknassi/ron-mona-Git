<?php
session_start();
$name = $_SESSION["name"] ?? "guest";
?>
<h1>Welcome, <?= htmlspecialchars($name) ?>!</h1>
<a href="logout.php">Log out</a>
