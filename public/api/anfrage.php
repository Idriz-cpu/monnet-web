<?php
// Verschickt Formular-Anfragen der Webseite per E-Mail. Läuft auf normalem PHP-Webspace (IONOS, netsite.lu).
const EMPFAENGER = 'info@mon-net.eu';
const ABSENDER = 'webseite@monnet.lu'; // muss eine Adresse der eigenen Domain sein, sonst landen Mails im Spam
const DANKE = ['de' => '/kontakt/danke/', 'fr' => '/fr/contact/merci/', 'en' => '/en/contact/thank-you/'];

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit; }
$lang = in_array($_POST['lang'] ?? '', ['de', 'fr', 'en'], true) ? $_POST['lang'] : 'de';
if (!empty($_POST['bot-field'])) { header('Location: ' . DANKE[$lang]); exit; } // Spam-Falle

$form = preg_replace('/[^a-z0-9_-]/i', '', $_POST['form-name'] ?? 'anfrage');
$email = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
$name = trim(strip_tags($_POST['name'] ?? ''));
if (!$email || $name === '' || empty($_POST['einwilligung'])) { http_response_code(400); exit('Bitte Name, gültige E-Mail und Einwilligung angeben.'); }

$zeilen = [];
foreach ($_POST as $k => $v) {
  if (in_array($k, ['bot-field', 'form-name'], true)) continue;
  $v = is_array($v) ? implode(', ', $v) : $v;
  $v = trim(strip_tags($v));
  if ($v === '') continue;
  $zeilen[] = str_pad(strip_tags($k) . ':', 22) . str_replace(["\r\n", "\r"], "\n", $v);
}
$betreff = '=?UTF-8?B?' . base64_encode('Neue Anfrage (' . $form . ') von ' . str_replace(["\r", "\n"], '', $name)) . '?=';
$kopf = "From: MON-NET Webseite <" . ABSENDER . ">\r\nReply-To: $email\r\nContent-Type: text/plain; charset=UTF-8";
mail(EMPFAENGER, $betreff, implode("\n", $zeilen), $kopf);
header('Location: ' . DANKE[$lang]);
