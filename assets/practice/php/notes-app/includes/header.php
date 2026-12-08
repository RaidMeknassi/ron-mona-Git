<?php
if (session_status() === PHP_SESSION_NONE) session_start();
require_once __DIR__ . "/functions.php";
?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Notes</title>
    <style>
        body{font-family:system-ui,sans-serif;max-width:760px;margin:30px auto;padding:0 16px}
        header{display:flex;justify-content:space-between;align-items:center}
        .card{border:1px solid #ddd;border-radius:10px;padding:14px;margin:12px 0}
        .card small{color:#777} .err{color:#c00} input,textarea{width:100%;padding:8px;margin:4px 0}
    </style>
</head>
<body>
<header>
    <h2>Notes</h2>
    <?php if (!empty($_SESSION["user_id"])): ?>
        <form action="logout.php" method="post">
            <input type="hidden" name="csrf" value="<?= csrf_token() ?>">
            <button>Log out</button>
        </form>
    <?php endif; ?>
</header>
