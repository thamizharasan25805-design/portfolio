<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect form data safely
    $first_name = htmlspecialchars($_POST['first_name']);
    $last_name  = htmlspecialchars($_POST['last_name']);
    $email      = htmlspecialchars($_POST['email']);
    $subject    = htmlspecialchars($_POST['subject']);
    $message    = htmlspecialchars($_POST['message']);
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Contact Form Result</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h2>Thank you for contacting me!</h2>
  <p><strong>First Name:</strong> <?php echo $first_name; ?></p>
  <p><strong>Last Name:</strong> <?php echo $last_name; ?></p>
  <p><strong>Email:</strong> <?php echo $email; ?></p>
  <p><strong>Subject:</strong> <?php echo $subject; ?></p>
  <p><strong>Message:</strong> <?php echo nl2br($message); ?></p>

  <p><a href="contact.html">Go Back</a></p>
</body>
</html>
