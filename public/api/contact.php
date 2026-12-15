<?php
// Production Contact Form Handler for Viyana Productions
error_reporting(0);
ini_set('display_errors', '0');

// 1. Security & Cache-Control Headers
header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('Cache-Control: no-cache, no-store, must-revalidate, max-age=0, s-maxage=0');
header('Pragma: no-cache');
header('Expires: 0');

// 2. CORS Preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// 3. Health check
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    http_response_code(200);
    echo json_encode([
        'status' => 'ok',
        'service' => 'Viyana Productions Contact API',
        'timestamp' => gmdate('Y-m-d\TH:i:s\Z')
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

// 4. Payload Size Limit (Max 64KB to prevent buffer/memory exhaustion)
if (isset($_SERVER['CONTENT_LENGTH']) && (int)$_SERVER['CONTENT_LENGTH'] > 65536) {
    http_response_code(413);
    echo json_encode(['success' => false, 'error' => 'Payload too large']);
    exit;
}

// 5. Rate Limiting Protection (Max 5 requests per 60 seconds per IP)
$clientIp = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
$clientIp = explode(',', $clientIp)[0];
$clientIp = preg_replace('/[^0-9a-fA-F:.]/', '', trim($clientIp));

$rateLimitDir = sys_get_temp_dir() . '/vp_ratelimit';
if (!is_dir($rateLimitDir)) {
    @mkdir($rateLimitDir, 0700, true);
}
$rateFile = $rateLimitDir . '/' . md5($clientIp) . '.json';
$now = time();
$requests = [];
if (file_exists($rateFile)) {
    $raw = @file_get_contents($rateFile);
    $requests = json_decode($raw, true) ?: [];
    $requests = array_filter($requests, function($t) use ($now) { return ($now - $t) < 60; });
}
if (count($requests) >= 5) {
    http_response_code(429);
    echo json_encode(['success' => false, 'error' => 'Too many requests. Please wait a moment before trying again.']);
    exit;
}
$requests[] = $now;
@file_put_contents($rateFile, json_encode($requests), LOCK_EX);

// 6. Extract input
$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!$data) {
    $data = $_POST;
}

// 7. Honeypot check (silently drop bot submissions without sending email)
if (!empty($data['website']) || !empty($data['company_url']) || !empty($data['hp_field'])) {
    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your message has been sent successfully.'
    ]);
    exit;
}

// 8. Sanitize & Prevent Email Header Injection (strip newlines from header fields)
$cleanHeader = function($val, $maxLen = 120) {
    $val = str_replace(["\r", "\n", "%0a", "%0d"], '', trim($val));
    return mb_substr($val, 0, $maxLen, 'UTF-8');
};

$name = htmlspecialchars($cleanHeader($data['name'] ?? '', 120), ENT_QUOTES, 'UTF-8');
$rawEmail = $cleanHeader($data['email'] ?? '', 120);
$email = filter_var($rawEmail, FILTER_VALIDATE_EMAIL) ? $rawEmail : '';
$phone = htmlspecialchars($cleanHeader($data['phone'] ?? 'N/A', 40), ENT_QUOTES, 'UTF-8');
$service = htmlspecialchars($cleanHeader($data['service'] ?? 'General Inquiry', 100), ENT_QUOTES, 'UTF-8');
$message = htmlspecialchars(mb_substr(trim($data['message'] ?? ''), 0, 5000, 'UTF-8'), ENT_QUOTES, 'UTF-8');

if (empty($name) || empty($message) || (empty($email) && empty($phone))) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Please provide your name, contact information (email or phone), and message.'
    ]);
    exit;
}

// Load .env / .env.local values when server environment variables are not pre-set
$localEnv = [];
foreach ([dirname(__DIR__, 2), dirname(__DIR__), __DIR__] as $envDir) {
    foreach (['.env', '.env.local'] as $envName) {
        $envFile = $envDir . DIRECTORY_SEPARATOR . $envName;
        if (is_file($envFile) && is_readable($envFile)) {
            $lines = @file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
            if ($lines !== false) {
                foreach ($lines as $line) {
                    $trimmed = trim($line);
                    if ($trimmed === '' || strpos($trimmed, '#') === 0 || strpos($trimmed, '=') === false) {
                        continue;
                    }
                    [$envKey, $envVal] = explode('=', $trimmed, 2);
                    $envKey = trim($envKey);
                    $envVal = trim($envVal);
                    if (strlen($envVal) >= 2 && (($envVal[0] === '"' && substr($envVal, -1) === '"') || ($envVal[0] === "'" && substr($envVal, -1) === "'"))) {
                        $envVal = substr($envVal, 1, -1);
                    }
                    $localEnv[$envKey] = $envVal;
                }
            }
        }
    }
}

$getConfig = function($key, $default = '') use ($localEnv) {
    $val = getenv($key);
    if ($val !== false && $val !== '') {
        return $val;
    }
    return isset($localEnv[$key]) && $localEnv[$key] !== '' ? $localEnv[$key] : $default;
};

$to = $getConfig('CONTACT_EMAIL_TO') ?: $getConfig('CONTACT_RECEIVER_EMAIL', 'info@viyana.productions');
$smtpUser = $getConfig('SMTP_USER', 'info@viyana.productions');
$smtpPass = $getConfig('SMTP_PASS', '');
$fromName = $getConfig('SMTP_FROM_NAME', 'Viyana Productions Web');
$effectiveEmail = !empty($email) ? $email : 'info@viyana.productions';

date_default_timezone_set('Asia/Kolkata');
$formattedDate = date('l, d F Y \a\t h:i A') . ' IST';

// 5. Save lead locally so it can never be lost
$leadData = [
    'id' => time() . rand(100, 999),
    'name' => $name,
    'email' => $email,
    'phone' => $phone,
    'service' => $service,
    'message' => $message,
    'date' => $formattedDate,
    'ip' => $_SERVER['REMOTE_ADDR'] ?? 'unknown'
];

$logLocations = [
    __DIR__ . '/inquiries.json',
    __DIR__ . '/../data/inquiries.json',
    dirname(__DIR__) . '/data/inquiries.json'
];

foreach ($logLocations as $loc) {
    try {
        $dir = dirname($loc);
        if (!is_dir($dir)) {
            @mkdir($dir, 0755, true);
        }
        $existing = [];
        if (file_exists($loc)) {
            $parsed = @json_decode(file_get_contents($loc), true);
            if (is_array($parsed)) $existing = $parsed;
        }
        array_unshift($existing, $leadData);
        if (count($existing) > 200) $existing = array_slice($existing, 0, 200);
        @file_put_contents($loc, json_encode($existing, JSON_PRETTY_PRINT));
    } catch (Throwable $e) {
        // Continue even if logging fails
    }
}

$subject = "New Inquiry: {$name} [{$service}]";

$textContent = "New Project Inquiry — Viyana Productions\r\n";
$textContent .= "------------------------------------------\r\n";
$textContent .= "Service: {$service}\r\n";
$textContent .= "Name: {$name}\r\n";
$textContent .= "Email: " . (!empty($email) ? $email : "Not provided") . "\r\n";
$textContent .= "Phone: {$phone}\r\n";
$textContent .= "Received: {$formattedDate}\r\n\r\n";
$textContent .= "Message:\r\n";
$textContent .= "{$message}\r\n";
$textContent .= "------------------------------------------\r\n";
$textContent .= (!empty($email) ? "Reply to: {$email}" : "Call: {$phone}") . "\r\n";

$htmlContent = '
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:20px;background-color:#0c0d0e;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,sans-serif;color:#ededed;">
  <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;background-color:#141517;border:1px solid #282828;border-radius:14px;overflow:hidden;">
    <tr>
      <td style="padding:28px;background:#1a1b1e;border-bottom:1px solid #282828;">
        <span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:#888;">NEW WEB INQUIRY</span>
        <h1 style="margin:4px 0 0;font-size:22px;color:#fff;">VIYANA PRODUCTIONS</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 28px;">
        <div style="display:inline-block;background:#fff;color:#000;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;padding:5px 12px;border-radius:16px;margin-bottom:18px;">' . htmlspecialchars($service) . '</div>
        <table border="0" cellpadding="8" cellspacing="0" width="100%" style="background:#1a1b1e;border-radius:8px;margin-bottom:20px;font-size:13px;">
          <tr><td style="color:#888;width:25%;">Name:</td><td style="color:#fff;font-weight:600;">' . htmlspecialchars($name) . '</td></tr>
          <tr><td style="color:#888;">Email:</td><td style="color:#fff;">' . (!empty($email) ? '<a href="mailto:' . htmlspecialchars($email) . '" style="color:#fff;">' . htmlspecialchars($email) . '</a>' : 'Not provided') . '</td></tr>
          <tr><td style="color:#888;">Phone:</td><td style="color:#fff;"><a href="tel:' . htmlspecialchars($phone) . '" style="color:#fff;">' . htmlspecialchars($phone) . '</a></td></tr>
          <tr><td style="color:#888;">Received:</td><td style="color:#aaa;">' . $formattedDate . '</td></tr>
        </table>
        <div style="font-size:11px;font-weight:700;color:#888;letter-spacing:1px;margin-bottom:6px;text-transform:uppercase;">Message / Brief:</div>
        <div style="background:#0e0f11;border:1px solid #282828;border-left:3px solid #fff;padding:14px;border-radius:6px;color:#ddd;font-size:13px;line-height:1.6;white-space:pre-wrap;">' . htmlspecialchars($message) . '</div>
      </td>
    </tr>
  </table>
</body>
</html>';

/**
 * Sends email via Hostinger authenticated SMTP (SSL on 465 or STARTTLS on 587)
 */
function send_smtp_mail($host, $port, $user, $pass, $to, $fromName, $fromEmail, $subject, $textContent, $htmlContent, $isTls = false) {
    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        ]
    ]);

    $protocol = $isTls ? 'tcp://' : 'ssl://';
    $socket = @stream_socket_client($protocol . $host . ':' . $port, $errno, $errstr, 8, STREAM_CLIENT_CONNECT, $context);

    if (!$socket) {
        return false;
    }

    stream_set_timeout($socket, 8);

    $read = function() use ($socket) {
        $data = '';
        while (!feof($socket)) {
            $line = fgets($socket, 515);
            if ($line === false) break;
            $data .= $line;
            if (isset($line[3]) && $line[3] === ' ') break;
        }
        return $data;
    };

    $send = function($cmd) use ($socket, $read) {
        fputs($socket, $cmd . "\r\n");
        return $read();
    };

    $read();
    $send("EHLO viyana.productions");

    if ($isTls) {
        $tlsRes = $send("STARTTLS");
        if (strpos($tlsRes, '220') === false) {
            fclose($socket);
            return false;
        }
        if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            fclose($socket);
            return false;
        }
        $send("EHLO viyana.productions");
    }

    $send("AUTH LOGIN");
    $send(base64_encode($user));
    $authRes = $send(base64_encode($pass));

    if (strpos($authRes, '235') === false) {
        fclose($socket);
        return false;
    }

    $send("MAIL FROM: <{$user}>");
    $send("RCPT TO: <{$to}>");
    $send("DATA");

    $boundary = "==Multipart_Boundary_x" . md5(time()) . "x";

    $headers  = "From: =?UTF-8?B?" . base64_encode($fromName) . "?= <{$user}>\r\n";
    $headers .= "Reply-To: <{$fromEmail}>\r\n";
    $headers .= "To: <{$to}>\r\n";
    $headers .= "Subject: =?UTF-8?B?" . base64_encode($subject) . "?=\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/alternative; boundary=\"{$boundary}\"\r\n";

    $body  = "--{$boundary}\r\n";
    $body .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $body .= $textContent . "\r\n\r\n";

    $body .= "--{$boundary}\r\n";
    $body .= "Content-Type: text/html; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $body .= $htmlContent . "\r\n\r\n";

    $body .= "--{$boundary}--\r\n";

    $res = $send($headers . "\r\n" . $body . "\r\n.");
    $send("QUIT");
    fclose($socket);

    return strpos($res, '250') !== false;
}

$smtpHost = $getConfig('SMTP_HOST', 'smtp.hostinger.com');
$smtpPort = (int)$getConfig('SMTP_PORT', '465');
$smtpSecure = $getConfig('SMTP_SECURE', 'true');
$useTls = ($smtpPort === 587 || $smtpSecure === 'tls');

$sent = false;

if (!empty($smtpUser) && !empty($smtpPass)) {
    // 1. Try configured SMTP SSL/STARTTLS
    try {
        $sent = send_smtp_mail($smtpHost, $smtpPort, $smtpUser, $smtpPass, $to, $fromName, $effectiveEmail, $subject, $textContent, $htmlContent, $useTls);
    } catch (Throwable $t) {
        $sent = false;
    }

    // 2. Try STARTTLS port 587 if primary port 465 failed
    if (!$sent && $smtpPort === 465) {
        try {
            $sent = send_smtp_mail($smtpHost, 587, $smtpUser, $smtpPass, $to, $fromName, $effectiveEmail, $subject, $textContent, $htmlContent, true);
        } catch (Throwable $t) {
            $sent = false;
        }
    }
}

// 3. Fallback: PHP mail using domain mailbox sender
if (!$sent) {
    $headers  = "From: Viyana Productions <info@viyana.productions>\r\n";
    $headers .= "Reply-To: <{$effectiveEmail}>\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $sent = @mail($to, $subject, $textContent, $headers, "-finfo@viyana.productions");
}

if (!$sent) {
    http_response_code(502);
    echo json_encode([
        'success' => false,
        'error' => 'Unable to dispatch email right now. Please reach us directly via WhatsApp or info@viyana.productions.'
    ]);
    exit;
}

echo json_encode([
    'success' => true,
    'message' => 'Thank you! Your message has been sent successfully. Our team will contact you shortly.'
]);
