<?php
require "includes/auth.php";
require "includes/db.php";
require "includes/functions.php";

$uid = $_SESSION["user_id"];   // always from the session, never from the form
$errors = [];

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    csrf_check();
    $title = trim($_POST["title"] ?? "");
    $body = trim($_POST["body"] ?? "");
    if ($title === "" || mb_strlen($title) > 100) {
        $errors[] = "The title must be 1 to 100 characters.";
    } else {
        $stmt = $pdo->prepare("INSERT INTO notes (user_id, title, body) VALUES (:uid, :title, :body)");
        $stmt->execute(["uid" => $uid, "title" => $title, "body" => $body]);
        header("Location: notes.php");
        exit;
    }
}

$q = trim($_GET["q"] ?? "");
if ($q !== "") {
    $stmt = $pdo->prepare("SELECT * FROM notes WHERE user_id = :uid
        AND (title LIKE :title_search OR body LIKE :body_search) ORDER BY created_at DESC");
    $stmt->execute(["uid" => $uid, "title_search" => "%$q%", "body_search" => "%$q%"]);
} else {
    $stmt = $pdo->prepare("SELECT * FROM notes WHERE user_id = :uid ORDER BY created_at DESC");
    $stmt->execute(["uid" => $uid]);
}
$notes = $stmt->fetchAll();

require "includes/header.php";
?>
<form method="get"><input name="q" value="<?= e($q) ?>" placeholder="Search notes"></form>

<h3>New note</h3>
<?php foreach ($errors as $error): ?><p class="err"><?= e($error) ?></p><?php endforeach; ?>
<form method="post">
    <input type="hidden" name="csrf" value="<?= csrf_token() ?>">
    <input name="title" placeholder="Title" maxlength="100" required>
    <textarea name="body" placeholder="Write your note"></textarea>
    <button>Add note</button>
</form>

<?php if (!$notes): ?>
    <p>No notes yet. Write your first one!</p>
<?php endif; ?>
<?php foreach ($notes as $n): ?>
    <div class="card">
        <strong><?= e($n["title"]) ?></strong> <small><?= e($n["created_at"]) ?></small>
        <p><?= nl2br(e($n["body"])) ?></p>
        <a href="edit.php?id=<?= $n["id"] ?>">Edit</a>
        <form action="delete.php" method="post" style="display:inline" onsubmit="return confirm('Delete this note?')">
            <input type="hidden" name="csrf" value="<?= csrf_token() ?>">
            <input type="hidden" name="id" value="<?= $n["id"] ?>">
            <button>Delete</button>
        </form>
    </div>
<?php endforeach; ?>
<?php require "includes/footer.php"; ?>
