<?php
session_start();
$_SESSION['admin']="active";

include "db.php";
$res = $conn->query("SELECT * FROM contacts ORDER BY id DESC");

echo "<h2>Contact Messages</h2>";
echo "<table border='1' cellpadding='5'>";
echo "<tr><th>Name</th><th>USN</th><th>Phone</th><th>Email</th><th>Message</th></tr>";

while($row = $res->fetch_assoc()){
    echo "<tr>
        <td>{$row['name']}</td>
        <td>{$row['usn']}</td>
        <td>{$row['phone']}</td>
        <td>{$row['email']}</td>
        <td>".htmlspecialchars($row['message'])."</td>
    </tr>";
}
echo "</table>";
?>