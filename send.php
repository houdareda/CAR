<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'phpmailer/Exception.php';
require 'phpmailer/PHPMailer.php';
require 'phpmailer/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // استلام البيانات من الفورم
    $name    = htmlspecialchars($_POST["name"]);
    $email   = htmlspecialchars($_POST["email"]);
    $phone   = htmlspecialchars($_POST["phone"]);
    $address = htmlspecialchars($_POST["address"]);
    $subject = htmlspecialchars($_POST["subject"]);
    $message = htmlspecialchars($_POST["message"]);

    $mail = new PHPMailer(true);

    try {
        // إعدادات SMTP (IONOS)
        $mail->isSMTP();
        $mail->Host       = 'smtp.ionos.de';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'info@schrotthandeltariko.de';
        $mail->Password   = 'Tarek.911';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        // إعدادات الإيميل
        $mail->setFrom('info@schrotthandeltariko.de', 'Website Contact Form');
        $mail->addAddress('info@schrotthandeltariko.de');
        $mail->addReplyTo($email, $name);

        $mail->Subject = 'Neue Kontaktanfrage: ' . $subject;
        $mail->Body = "
Name: $name
E-Mail: $email
Telefon: $phone
Adresse: $address

Nachricht:
$message
";

        $mail->send();
        echo "success";

    } catch (Exception $e) {
        echo "error";
    }
}
