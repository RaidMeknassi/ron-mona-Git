<?php
// Writing a file (replaces the content)
file_put_contents("notes.txt", "First note\n");

// Adding instead of replacing
file_put_contents("notes.txt", "Second note\n", FILE_APPEND | LOCK_EX);

// Reading a file
echo nl2br(htmlspecialchars(file_get_contents("notes.txt")));

// Reading line by line
$lines = file("notes.txt", FILE_IGNORE_NEW_LINES);
echo "<p>The file has " . count($lines) . " lines.</p>";

// JSON files
$book = ["title" => "PHP Basics", "pages" => 120];
file_put_contents("book.json", json_encode($book, JSON_PRETTY_PRINT));
$data = json_decode(file_get_contents("book.json"), true);
echo "Title: " . htmlspecialchars($data["title"]);
