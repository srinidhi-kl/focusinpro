<?php
/**
 * Focusin Production — Lead & Quote Form Mail Handler (Hostinger PHP)
 * Receives POST requests from #contactPageForm and #popupQuoteForm
 * and delivers formatted leads to mr.nidhikl@gmail.com (temporary test recipient).
 */

declare(strict_types=1);

$RECIPIENT_EMAIL = 'mr.nidhikl@gmail.com';
$FROM_EMAIL      = 'no-reply@focusinpro.com';
$FROM_NAME       = 'Focusin Production Website';

header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

$acceptHeader = strtolower((string) ($_SERVER['HTTP_ACCEPT'] ?? ''));
$contentType  = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? ''));
$wantsJson    = strpos($acceptHeader, 'application/json') !== false || strpos($contentType, 'application/json') !== false;

function respond(bool $success, string $message, int $status = 200, array $extra = []): void
{
    global $wantsJson;
    http_response_code($status);

    if ($wantsJson) {
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode(array_merge([
            'success' => $success,
            'message' => $message,
        ], $extra), JSON_UNESCAPED_UNICODE);
        exit;
    }

    header('Content-Type: text/html; charset=UTF-8');
    $safeMsg = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
    $title   = $success ? 'Inquiry Received — Focusin Production' : 'Submission Error — Focusin Production';
    $accent  = $success ? '#22c55e' : '#ff203c';
    echo <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{$title}</title>
  <style>
    body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #060609; color: #ffffff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; padding: 24px; }
    .card { max-width: 460px; width: 100%; background: #0f0f17; border: 1px solid rgba(255,255,255,0.12); border-radius: 14px; padding: 28px; text-align: center; }
    h1 { margin: 0 0 12px; font-size: 1.35rem; color: {$accent}; }
    p { margin: 0 0 22px; color: #b5b5c6; line-height: 1.6; font-size: 0.95rem; }
    a { display: inline-block; padding: 12px 22px; background: #ff203c; color: #fff; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 0.9rem; }
  </style>
</head>
<body>
  <div class="card">
    <h1>{$title}</h1>
    <p>{$safeMsg}</p>
    <a href="contact.html">Return to Focusin Production</a>
  </div>
</body>
</html>
HTML;
    exit;
}

function clean_header_value(string $value, int $maxLen = 180): string
{
    $value = str_replace(["\r", "\n", "\0", '%0a', '%0d', '%0A', '%0D'], ' ', $value);
    $value = trim(preg_replace('/\s+/', ' ', $value) ?? '');
    return substr($value, 0, $maxLen);
}

function clean_text(string $value, int $maxLen = 5000): string
{
    $value = str_replace("\0", '', trim($value));
    return substr($value, 0, $maxLen);
}

// Same-origin guard when Origin header is present
$allowedHosts = ['focusinpro.com', 'www.focusinpro.com', 'focusinpro.vercel.app', 'localhost', '127.0.0.1'];
$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    if ($originHost !== '' && in_array($originHost, $allowedHosts, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
    }
}

$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? ''));
if ($method === 'OPTIONS') {
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Accept');
    http_response_code(204);
    exit;
}

if ($method !== 'POST') {
    respond(false, 'Method not allowed.', 405);
}

// Read JSON or standard form POST body
$input = [];
if (strpos($contentType, 'application/json') !== false) {
    $raw = file_get_contents('php://input');
    $decoded = is_string($raw) ? json_decode($raw, true) : null;
    if (!is_array($decoded)) {
        respond(false, 'Invalid request payload.', 400);
    }
    $input = $decoded;
} else {
    $input = $_POST;
}

// Honeypot spam protection
if (trim((string) ($input['_honey'] ?? '')) !== '') {
    respond(true, 'Inquiry received.', 200);
}

$name      = clean_header_value((string) ($input['name'] ?? ''), 120);
$company   = clean_header_value((string) ($input['company'] ?? ''), 160);
$email     = clean_header_value((string) ($input['email'] ?? ''), 180);
$phone     = clean_header_value((string) ($input['phone'] ?? ''), 60);
$service   = clean_header_value((string) ($input['service'] ?? ''), 160);
$details   = clean_text((string) ($input['details'] ?? ''), 5000);
$refCode   = clean_header_value((string) ($input['reference_id'] ?? ''), 40);
$source    = clean_header_value((string) ($input['source_form'] ?? 'Website Form'), 80);
$pageUrl   = clean_text((string) ($input['page_url'] ?? ''), 300);

if ($refCode === '') {
    $refCode = '#FP-2026-' . random_int(1000, 9999);
}

if ($name === '' || $phone === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Please provide your name, a valid email address, and phone number.', 400);
}

$subjectLabel = $source === 'Popup Quote Form' ? 'New Quote Request' : 'New Production Lead';
$rawSubject   = "{$subjectLabel} {$refCode} — {$name}";
$encodedSubj  = '=?UTF-8?B?' . base64_encode($rawSubject) . '?=';
$encodedFrom  = '=?UTF-8?B?' . base64_encode($FROM_NAME) . '?=';
$replyName    = trim(str_replace(['"', '<', '>'], '', $name));
$replyHeader  = $replyName !== ''
    ? '=?UTF-8?B?' . base64_encode($replyName) . "?= <{$email}>"
    : $email;

$timestamp = gmdate('Y-m-d H:i:s') . ' UTC';
$rows = [
    'Reference ID'  => $refCode,
    'Form Source'   => $source,
    'Name'          => $name,
    'Company/Brand' => $company !== '' ? $company : '—',
    'Email'         => $email,
    'Phone'         => $phone,
    'Service'       => $service !== '' ? $service : '—',
    'Project Scope' => $details !== '' ? $details : '—',
    'Page URL'      => $pageUrl !== '' ? $pageUrl : '—',
    'Submitted At'  => $timestamp,
];

$htmlRows = '';
foreach ($rows as $label => $value) {
    $safeLabel = htmlspecialchars($label, ENT_QUOTES, 'UTF-8');
    $safeVal   = nl2br(htmlspecialchars($value, ENT_QUOTES, 'UTF-8'));
    $htmlRows .= "<tr><th style=\"text-align:left;padding:10px 14px;border:1px solid #e5e7eb;background:#f8fafc;width:160px;font-size:13px;color:#111827;\">{$safeLabel}</th>"
        . "<td style=\"padding:10px 14px;border:1px solid #e5e7eb;font-size:13px;color:#1f2937;\">{$safeVal}</td></tr>";
}

$safeRef  = htmlspecialchars($refCode, ENT_QUOTES, 'UTF-8');
$safeSubj = htmlspecialchars($subjectLabel, ENT_QUOTES, 'UTF-8');
$htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:24px;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #e5e7eb;">
    <div style="background:#060609;color:#ffffff;padding:18px 22px;">
      <div style="font-size:11px;letter-spacing:0.12em;color:#ff203c;font-weight:700;text-transform:uppercase;">Focusin Production Lead Alert</div>
      <div style="font-size:18px;font-weight:800;margin-top:4px;">{$safeSubj} ({$safeRef})</div>
    </div>
    <div style="padding:20px 22px;">
      <table style="width:100%;border-collapse:collapse;">{$htmlRows}</table>
    </div>
  </div>
</body>
</html>
HTML;

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    "From: {$encodedFrom} <{$FROM_EMAIL}>",
    "Reply-To: {$replyHeader}",
    'X-Mailer: PHP/' . phpversion(),
];

$headerString = implode("\r\n", $headers);
$sent = @mail($RECIPIENT_EMAIL, $encodedSubj, $htmlBody, $headerString, "-f{$FROM_EMAIL}");

if (!$sent) {
    // Fallback without -f flag in case hosting restricts sendmail envelope override
    $sent = @mail($RECIPIENT_EMAIL, $encodedSubj, $htmlBody, $headerString);
}

if ($sent) {
    respond(true, 'Inquiry delivered to Focusin Production.', 200, ['reference_id' => $refCode]);
}

respond(false, 'Our mail server could not dispatch your inquiry right now. Please email us directly below.', 500, ['reference_id' => $refCode]);
