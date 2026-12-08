PHP from Zero to Hero - Practice Files
======================================

1. Install XAMPP and start Apache (and MySQL for the advanced level).
2. Copy the folder "php-course" into C:\xampp\htdocs\
3. Open http://localhost/php-course/ in your browser.
   Each file is named like in the lessons, for example
   http://localhost/php-course/hello.php

Folders
- php-course\            the files from the Beginner and Intermediate levels
- php-course\login\     the login system (Building a Login System)
- php-course\api\       the small JSON API (JSON and APIs in PHP)
- php-course\challenges\ broken.php (5 bugs) and unsafe.php (4 security problems)
- php-course\solutions\  the fixed versions - try first, then compare!
- sql\                   SQL to paste into phpMyAdmin (SQL tab):
                         cafe.sql      database "cafe" with products and users
                         notes_app.sql database "notes_app" for the final project
- shop-app\              Composer project (Composer and Namespaces).
                         Copy it to htdocs, then run "composer install" inside it.
- notes-app\             full solution of the final project (A Notes App with Login).
                         Run sql\notes_app.sql first, then open
                         http://localhost/notes-app/

Database login on a fresh XAMPP: user "root", empty password.
On a real server always use your own user and a strong password.
