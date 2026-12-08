<?php
session_start();

$_SESSION["views"] = ($_SESSION["views"] ?? 0) + 1;
?>
<p>You opened this page <?= $_SESSION["views"] ?> times.</p>
