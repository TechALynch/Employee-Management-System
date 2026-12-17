<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = str_replace(["", "
"], " ", $_POST["name"]);
    $email = filter_var($_POST["email"], FILTER_VALIDATE_EMAIL);
    if ($email === false) { http_response_code(400); exit("Invalid email address."); }
    $message = $_POST["message"];
    $to = "you@example.com"; // set your own contact address
    $subject = "Contact Developer: $name";
    $headers = "From: $email";

    if (mail($to, $subject, $message, $headers)) {
        echo "Message sent successfully.";
    } else {
        echo "Message delivery failed.";
    }
}
?>
