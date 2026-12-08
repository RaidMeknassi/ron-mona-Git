<?php
// Cookies must be set before any HTML is sent
if (isset($_GET["lang"])) {
    setcookie("lang", $_GET["lang"], time() + 60 * 60 * 24 * 30);   // 30 days
    $lang = $_GET["lang"];
} else {
    $lang = $_COOKIE["lang"] ?? "en";
}
?>
<p>Your language: <?= htmlspecialchars($lang) ?></p>
<a href="cookie.php?lang=en">English</a> |
<a href="cookie.php?lang=fr">French</a>
