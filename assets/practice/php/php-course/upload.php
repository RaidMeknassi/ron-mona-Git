<?php
// Safe upload: check error, size and real type, pick our own name,
// and store it outside the web folder on a real server.
$message = "";
if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_FILES["photo"])) {
    $f = $_FILES["photo"];
    $allowed = ["image/jpeg" => "jpg", "image/png" => "png"];

    if ($f["error"] !== UPLOAD_ERR_OK) {
        $message = "Upload failed.";
    } elseif ($f["size"] > 2 * 1024 * 1024) {
        $message = "The file is bigger than 2 MB.";
    } else {
        $type = (new finfo(FILEINFO_MIME_TYPE))->file($f["tmp_name"]);
        if (!isset($allowed[$type])) {
            $message = "Only JPG and PNG images.";
        } else {
            if (!is_dir("uploads")) mkdir("uploads");
            $name = bin2hex(random_bytes(8)) . "." . $allowed[$type];
            move_uploaded_file($f["tmp_name"], "uploads/" . $name);
            $message = "Saved as " . $name;
        }
    }
}
?>
<p><?= htmlspecialchars($message) ?></p>
<form method="post" enctype="multipart/form-data">
    <input type="file" name="photo" accept="image/png, image/jpeg">
    <button>Upload</button>
</form>
