<?php
include "db.php";
setcookie("visited", "yes", time()+3600, "/");

$name = trim($_POST['name']);
$usn = trim($_POST['usn']);
$phone = trim($_POST['phone']);
$email = trim($_POST['email']);
$message = trim($_POST['message']);

if(empty($name) || empty($usn) || empty($phone) || !filter_var($email, FILTER_VALIDATE_EMAIL)){
    echo "<script>alert('Invalid input!'); window.history.back();</script>";
    exit;
}

$stmt = $conn->prepare("INSERT INTO contacts (name, usn, phone, email, message) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("sssss", $name, $usn, $phone, $email, $message);

if($stmt->execute()){
    echo "<script>alert('Submitted Successfully!'); window.location.href='index.html';</script>";
} else {
    echo "<script>alert('Error submitting!'); window.history.back();</script>";
}
?>