<?php
$servername = "localhost"; // Usually localhost
$username = "root"; // Your MySQL username
$password = "123456"; // Your MySQL password
$dbname = "user_management"; // Database name

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
