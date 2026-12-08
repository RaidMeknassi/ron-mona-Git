<?php
$name = $_GET["name"] ?? "";
?>
<form action="hello_form.php" method="get">
    <label>Your name: <input type="text" name="name"></label>
    <button>Send</button>
</form>

<?php if ($name !== ""): ?>
    <p>Hello, <?= htmlspecialchars($name) ?>!</p>
<?php endif; ?>
