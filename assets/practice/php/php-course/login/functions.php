<?php
function e(?string $text): string {
    return htmlspecialchars($text ?? "", ENT_QUOTES, "UTF-8");
}
function csrf_token(): string {
    if (empty($_SESSION["csrf"])) {
        $_SESSION["csrf"] = bin2hex(random_bytes(32));
    }
    return $_SESSION["csrf"];
}
function csrf_check(): void {
    if (!hash_equals($_SESSION["csrf"] ?? "", $_POST["csrf"] ?? "")) {
        http_response_code(400);
        exit("Invalid request.");
    }
}
