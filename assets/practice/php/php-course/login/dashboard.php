<?php
require "auth.php";
require "functions.php";
?>
<h1>Welcome, <?= e($_SESSION["email"]) ?></h1>
<p>This page is private.</p>
<form action="logout.php" method="post">
    <input type="hidden" name="csrf" value="<?= csrf_token() ?>">
    <button>Log out</button>
</form>
