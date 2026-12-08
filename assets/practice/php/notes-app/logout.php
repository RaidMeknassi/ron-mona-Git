<?php
session_start();
require "includes/functions.php";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    csrf_check();
    $_SESSION = [];
    session_destroy();
}
header("Location: login.php");
exit;
