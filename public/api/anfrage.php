<?php
// Verschickt Formular-Anfragen der Webseite per E-Mail (mit optionalen Anhängen).
// Läuft auf normalem PHP-Webspace (IONOS, netsite.lu). Bestätigungsseite nur, wenn mail() den Versand angenommen hat.
const EMPFAENGER = 'info@mon-net.eu';
const ABSENDER = 'webseite@monnet.lu'; // Adresse der eigenen Domain, sonst landen Mails im Spam
const DANKE = ['de' => '/kontakt/danke/', 'fr' => '/fr/contact/merci/', 'en' => '/en/contact/thank-you/'];
const MAX_DATEIEN = 3;
const MAX_BYTES = 10 * 1024 * 1024;
const ERLAUBT = ['application/pdf' => 'pdf', 'image/jpeg' => 'jpg', 'image/png' => 'png'];

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit; }
$lang = in_array($_POST['lang'] ?? '', ['de', 'fr', 'en'], true) ? $_POST['lang'] : 'de';
$back = $_POST['back'] ?? DANKE[$lang];
if (!preg_match('#^/[a-z0-9/_-]*$#i', $back)) $back = '/';
$form = preg_replace('/[^a-z0-9_-]/i', '', $_POST['form-name'] ?? 'anfrage');
$anker = $form === 'waermepumpe' ? '#wp-form' : '#anfrage';
function zurueck($code) { global $back, $anker; header('Location: ' . $back . '?fehler=' . $code . $anker, true, 303); exit; }

// Spam-Schutz: verstecktes Feld und zu schnelles Absenden (unter 3 Sekunden) still verwerfen
if (!empty($_POST['bot-field'])) { header('Location: ' . DANKE[$lang], true, 303); exit; }
$ts = (int)($_POST['ts'] ?? 0);
if ($ts > 0 && (microtime(true) * 1000 - $ts) < 3000) { header('Location: ' . DANKE[$lang], true, 303); exit; }

$email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$name = trim(strip_tags($_POST['name'] ?? ''));
if (!$email || $name === '' || empty($_POST['einwilligung'])) zurueck('eingabe');

// Anhänge prüfen
$anhaenge = [];
if (!empty($_FILES['dateien']['name'][0])) {
  $n = count($_FILES['dateien']['name']);
  if ($n > MAX_DATEIEN) zurueck('dateien');
  $summe = 0; $finfo = new finfo(FILEINFO_MIME_TYPE);
  for ($i = 0; $i < $n; $i++) {
    if ($_FILES['dateien']['error'][$i] === UPLOAD_ERR_NO_FILE) continue;
    if ($_FILES['dateien']['error'][$i] !== UPLOAD_ERR_OK) zurueck('dateien');
    $tmp = $_FILES['dateien']['tmp_name'][$i];
    $summe += filesize($tmp);
    $mime = $finfo->file($tmp);
    if ($summe > MAX_BYTES || !isset(ERLAUBT[$mime]) || !is_uploaded_file($tmp)) zurueck('dateien');
    $basis = preg_replace('/[^a-z0-9_-]/i', '_', pathinfo($_FILES['dateien']['name'][$i], PATHINFO_FILENAME));
    $anhaenge[] = ['name' => substr($basis, 0, 60) . '.' . ERLAUBT[$mime], 'mime' => $mime, 'data' => file_get_contents($tmp)];
  }
}

$zeilen = [];
foreach ($_POST as $k => $v) {
  if (in_array($k, ['bot-field', 'form-name', 'ts', 'back'], true)) continue;
  $v = is_array($v) ? implode(', ', $v) : $v;
  $v = trim(strip_tags($v));
  if ($v === '') continue;
  $zeilen[] = str_pad(strip_tags($k) . ':', 22) . str_replace(["\r\n", "\r"], "\n", $v);
}
if ($anhaenge) $zeilen[] = str_pad('anhaenge:', 22) . implode(', ', array_column($anhaenge, 'name'));
$text = implode("\n", $zeilen);
$betreff = '=?UTF-8?B?' . base64_encode('Neue Anfrage (' . $form . ') von ' . str_replace(["\r", "\n"], '', $name)) . '?=';
$kopf = "From: MON-NET Webseite <" . ABSENDER . ">\r\nReply-To: $email\r\nMIME-Version: 1.0\r\n";

if ($anhaenge) {
  $grenze = 'mn_' . bin2hex(random_bytes(12));
  $kopf .= "Content-Type: multipart/mixed; boundary=\"$grenze\"";
  $body = "--$grenze\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n$text\r\n";
  foreach ($anhaenge as $a) {
    $body .= "--$grenze\r\nContent-Type: {$a['mime']}; name=\"{$a['name']}\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"{$a['name']}\"\r\n\r\n" . chunk_split(base64_encode($a['data'])) . "\r\n";
  }
  $body .= "--$grenze--";
} else {
  $kopf .= "Content-Type: text/plain; charset=UTF-8";
  $body = $text;
}

if (!mail(EMPFAENGER, $betreff, $body, $kopf)) zurueck('versand');
header('Location: ' . DANKE[$lang], true, 303);
