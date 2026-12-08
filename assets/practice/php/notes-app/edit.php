<?php
require "includes/auth.php";
require "includes/db.php";
require "includes/functions.php";

$uid = $_SESSION["user_id"];
$id = (int)($_GET["id"] ?? $_POST["id"] ?? 0);

// The AND user_id is the security guard
$stmt = $pdo->prepare("SELECT * FROM notes WHERE id = :id AND user_id = :uid");
$stmt->execute(["id" => $id, "uid" => $uid]);
$note = $stmt->fetch();
if (!$note) {
    http_response_code(404);
    exit("Note not found");
}

$error = "";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    csrf_check();
    $title = trim($_POST["title"] ?? "");
    if ($title === "" || mb_strlen($title) > 100) {
        $error = "The title must be 1 to 100 characters.";
    } else {
        $stmt = $pdo->prepare("UPDATE notes SET title = :title, body = :body WHERE id = :id AND user_id = :uid");
        $stmt->execute(["title" => $title, "body" => trim($_POST["body"] ?? ""), "id" => $id, "uid" => $uid]);
        header("Location: notes.php");
        exit;
    }
}
require "includes/header.php";
?>
<h1>Edit note</h1>
<?php if ($error): ?><p class="err"><?= e($error) ?></p><?php endif; ?>
<form method="post">
    <input type="hidden" name="csrf" value="<?= csrf_token() ?>">
    <input type="hidden" name="id" value="<?= $note["id"] ?>">
    <input name="title" value="<?= e($note["title"]) ?>" maxlength="100" required>
    <textarea name="body"><?= e($note["body"]) ?></textarea>
    <button>Save</button> <a href="notes.php">Cancel</a>
</form>
<?php require "includes/footer.php"; ?>
