<?php
/*
 * Receives the quote form (contact.html) and sends two emails:
 *   1. the enquiry, to QUOTES_TO, with the visitor as Reply-To
 *   2. a short confirmation to the visitor, if they gave an email address
 * Both mailboxes below must exist in cPanel. No passwords are needed here.
 */
declare(strict_types=1);

const QUOTES_TO    = 'info@brickvillegroup.co.ke';
const MAIL_FROM    = 'no-reply@brickvillegroup.co.ke';
const MAX_PER_HOUR = 5; // enquiries per visitor (IP address)

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function reply(int $status, string $message): void
{
    http_response_code($status);
    echo json_encode(['ok' => $status === 200, 'message' => $message]);
    exit;
}

/** One line of text: no line breaks or control characters, so it is safe in email headers. */
function line(string $key, int $max): string
{
    $value = $_POST[$key] ?? '';
    $value = is_string($value) ? $value : '';
    return mb_substr(trim((string) preg_replace('/[\p{C}\s]+/u', ' ', $value)), 0, $max);
}

function send(string $to, string $subject, string $body, string $replyTo): bool
{
    $headers = [
        'From'         => 'Brickville Group <' . MAIL_FROM . '>',
        'Reply-To'     => $replyTo,
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
    ];
    if ($to !== QUOTES_TO) {
        $headers['Auto-Submitted'] = 'auto-replied';
    }
    return mail($to, mb_encode_mimeheader($subject, 'UTF-8', 'B'), chunk_split(base64_encode($body)), $headers, '-f' . MAIL_FROM);
}

/** Counts recent enquiries per visitor in a temp file. Never blocks if the file cannot be used. */
function tooMany(): bool
{
    $file = sys_get_temp_dir() . '/brickville-' . hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? ''));
    $handle = @fopen($file, 'c+');
    if (!$handle || !flock($handle, LOCK_EX)) {
        return false;
    }
    $times = array_filter(explode(',', (string) stream_get_contents($handle)), fn($t) => (int) $t > time() - 3600);
    $blocked = count($times) >= MAX_PER_HOUR;
    if (!$blocked) {
        $times[] = time();
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, implode(',', $times));
    fclose($handle);
    return $blocked;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, 'Please use the form on the contact page.');
}
// Only accept posts from this website.
$origin = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
$host = parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST);
if ($origin && $origin !== $host) {
    reply(403, 'Please use the form on the contact page.');
}
// Hidden field that people never see. Bots fill it in, so quietly ignore them.
if (line('website', 100) !== '') {
    reply(200, 'Thank you.');
}

$name     = line('name', 100);
$business = line('business', 150);
$email    = line('email', 150);
$phone    = line('phone', 40);
$services = line('services', 300);
$details  = is_string($_POST['details'] ?? null) ? trim(mb_substr($_POST['details'], 0, 15000)) : '';

if ($name === '' || $phone === '' || $services === '') {
    reply(422, 'Please fill in your name, phone number and at least one service.');
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(422, 'Please check your email address.');
}
if (tooMany()) {
    reply(429, 'You have sent several enquiries already. Please use WhatsApp instead.');
}

$body = "New quote request from the website\n\n"
    . "Name: $name\n"
    . 'Business: ' . ($business ?: 'Not provided') . "\n"
    . 'Email: ' . ($email ?: 'Not provided') . "\n"
    . "Phone: $phone\n"
    . "Services: $services\n"
    . ($details !== '' ? "\n$details\n" : '')
    . ($email !== '' ? "\nReply to this email to answer $name directly.\n" : "\nNo email given. Please call or WhatsApp.\n");

if (!send(QUOTES_TO, 'Quote request: ' . ($business ?: $name), $body, $email ?: QUOTES_TO)) {
    error_log('Brickville quote form: the enquiry email could not be sent.');
    reply(500, 'We could not send your enquiry. Please use WhatsApp instead.');
}

// The confirmation repeats nothing the visitor typed, so it cannot be used to send spam to others.
if ($email !== '') {
    send($email, 'We have received your quote request',
        "Hello,\n\n"
        . "Thank you for contacting Brickville Group. We have received your request for a quote and will get back to you to discuss the next steps.\n\n"
        . "If you need to add anything, email " . QUOTES_TO . " or WhatsApp +254 714 858943.\n\n"
        . "Brickville Group\nEmbakasi Fedha, Nairobi, Kenya\nhttps://brickvillegroup.co.ke\n\n"
        . "This is an automatic message, so replies to this address are not read. If you did not make this request, please ignore it.\n",
        QUOTES_TO);
}
reply(200, 'Thank you. Your request has been sent.');
