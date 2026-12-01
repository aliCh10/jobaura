<?php

declare(strict_types=1);

use PHPMailer\PHPMailer\Exception as PHPMailerException;
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;

ob_start();
ini_set('display_errors', '0');
ini_set('log_errors', '0');
error_reporting(E_ALL);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const APPLY_CONFIG_PATH = '/home/jobaurc/config/mail.php';
const DEFAULT_MAX_CV_BYTES = 5242880;
const DEFAULT_BACKUP_RETENTION_DAYS = 90;
const RATE_LIMIT_WINDOW = 3600;
const RATE_LIMIT_MAX = 5;

$applyResponded = false;

function send_json(int $status, array $payload): void
{
    global $applyResponded;

    $applyResponded = true;

    while (ob_get_level() > 0) {
        ob_end_clean();
    }

    if (!headers_sent()) {
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
    }

    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function ok(): void
{
    send_json(200, ['ok' => true]);
}

function fail(int $status, string $code): void
{
    send_json($status, ['ok' => false, 'error' => $code]);
}

register_shutdown_function(function () use (&$applyResponded): void {
    if ($applyResponded) {
        return;
    }

    $lastError = error_get_last();

    if ($lastError === null) {
        return;
    }

    $fatalTypes = [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR];

    if (!in_array($lastError['type'], $fatalTypes, true)) {
        return;
    }

    while (ob_get_level() > 0) {
        ob_end_clean();
    }

    if (!headers_sent()) {
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
    }

    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'server_error'], JSON_UNESCAPED_UNICODE);
});

function truncate_utf8(string $value, int $maxLength): string
{
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $maxLength, 'UTF-8');
    }

    return substr($value, 0, $maxLength);
}

function clean_text(string $value, int $maxLength): string
{
    $value = strip_tags($value);
    $value = htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

    return trim(truncate_utf8($value, $maxLength));
}

function header_value(string $value, int $maxLength): string
{
    $value = strip_tags($value);
    $value = (string) preg_replace('/[\r\n]+/', ' ', $value);

    return trim(truncate_utf8($value, $maxLength));
}

function post_value(string $key): string
{
    if (!isset($_POST[$key]) || !is_string($_POST[$key])) {
        return '';
    }

    return $_POST[$key];
}

function safe_name_part(string $value, string $fallback): string
{
    $value = strip_tags($value);
    $value = (string) preg_replace('/[^\p{L}\p{N}]+/u', '-', $value);
    $value = trim($value, "- \t\n\r\0\x0B");
    $value = truncate_utf8($value, 40);

    return $value === '' ? $fallback : $value;
}

function attachment_name(string $fullName, string $extension): string
{
    $parts = preg_split('/\s+/u', trim(strip_tags($fullName)));
    $first = isset($parts[0]) ? safe_name_part($parts[0], 'Prenom') : 'Prenom';
    $last = is_array($parts) && count($parts) > 1
        ? safe_name_part($parts[count($parts) - 1], 'Nom')
        : 'Nom';

    return 'CV-' . $first . '-' . $last . '.' . $extension;
}

function has_file_signature(string $path, string $signature): bool
{
    $handle = @fopen($path, 'rb');

    if ($handle === false) {
        return false;
    }

    $bytes = fread($handle, strlen($signature));
    fclose($handle);

    return $bytes === $signature;
}

function is_docx_archive(string $path): bool
{
    if (!has_file_signature($path, "PK\x03\x04")) {
        return false;
    }

    if (!class_exists('ZipArchive')) {
        return true;
    }

    $zip = new ZipArchive();

    if ($zip->open($path) !== true) {
        return false;
    }

    $hasDocument = $zip->locateName('word/document.xml') !== false;
    $hasTypes = $zip->locateName('[Content_Types].xml') !== false;
    $zip->close();

    return $hasDocument && $hasTypes;
}

function normalize_origin(string $value): string
{
    $value = trim($value);

    if ($value === '') {
        return '';
    }

    $parts = parse_url($value);

    if (!is_array($parts) || !isset($parts['scheme']) || !isset($parts['host'])) {
        if (preg_match('#^https?://[^/]+#i', $value, $matches) === 1) {
            $value = $matches[0];
            $parts = parse_url($value);
        }
    }

    if (!is_array($parts) || !isset($parts['scheme']) || !isset($parts['host'])) {
        return '';
    }

    $port = isset($parts['port']) ? ':' . $parts['port'] : '';

    return strtolower($parts['scheme'] . '://' . $parts['host'] . $port);
}

function check_origin(array $allowedOrigins): bool
{
    $origin = isset($_SERVER['HTTP_ORIGIN']) && is_string($_SERVER['HTTP_ORIGIN'])
        ? trim($_SERVER['HTTP_ORIGIN'])
        : '';
    $referer = isset($_SERVER['HTTP_REFERER']) && is_string($_SERVER['HTTP_REFERER'])
        ? trim($_SERVER['HTTP_REFERER'])
        : '';

    if ($origin !== '') {
        $source = $origin;
    } elseif ($referer !== '') {
        $source = $referer;
    } else {
        return false;
    }

    $allowed = [];

    foreach ($allowedOrigins as $item) {
        if (!is_string($item)) {
            continue;
        }

        $normalized = normalize_origin($item);

        if ($normalized !== '') {
            $allowed[] = $normalized;
        }
    }

    return in_array(normalize_origin($source), $allowed, true);
}

function cleanup_rate_files(string $dir): void
{
    $files = glob($dir . DIRECTORY_SEPARATOR . 'apply-*.rate');

    if (!is_array($files)) {
        return;
    }

    $now = time();

    foreach ($files as $file) {
        if (!is_file($file)) {
            continue;
        }

        $modifiedAt = @filemtime($file);
        $modifiedAt = $modifiedAt === false ? 0 : (int) $modifiedAt;

        if ($now - $modifiedAt > RATE_LIMIT_WINDOW) {
            @unlink($file);
        }
    }
}

function check_rate_limit(string $dir, string $hash): void
{
    if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) {
        fail(500, 'server_error');
    }

    $lock = @fopen($dir . DIRECTORY_SEPARATOR . 'apply-rate.lock', 'c');

    if ($lock === false || !flock($lock, LOCK_EX)) {
        if ($lock !== false) {
            fclose($lock);
        }

        fail(500, 'server_error');
    }

    cleanup_rate_files($dir);

    $files = glob($dir . DIRECTORY_SEPARATOR . 'apply-' . $hash . '-*.rate');
    $count = is_array($files) ? count($files) : 0;

    if ($count >= RATE_LIMIT_MAX) {
        flock($lock, LOCK_UN);
        fclose($lock);
        fail(429, 'rate_limited');
    }

    $token = $dir . DIRECTORY_SEPARATOR . 'apply-' . $hash . '-' . time() . '-' . bin2hex(random_bytes(6)) . '.rate';
    $written = @file_put_contents($token, '1');

    flock($lock, LOCK_UN);
    fclose($lock);

    if ($written === false) {
        fail(500, 'server_error');
    }
}

function backup_cv(string $dir, string $tmpPath, string $extension): void
{
    if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) {
        fail(500, 'server_error');
    }

    $target = $dir . DIRECTORY_SEPARATOR . 'cv-' . bin2hex(random_bytes(16)) . '.' . $extension;

    if (!@copy($tmpPath, $target)) {
        fail(500, 'server_error');
    }

    @chmod($target, 0600);
}

function cleanup_backups(string $dir, int $retentionDays): void
{
    if ($dir === '' || !is_dir($dir)) {
        return;
    }

    $files = glob($dir . DIRECTORY_SEPARATOR . 'cv-*');

    if (!is_array($files)) {
        return;
    }

    $cutoff = time() - ($retentionDays * 86400);

    foreach ($files as $file) {
        if (!is_file($file)) {
            continue;
        }

        $modifiedAt = @filemtime($file);
        $modifiedAt = $modifiedAt === false ? 0 : (int) $modifiedAt;

        if ($modifiedAt < $cutoff) {
            @unlink($file);
        }
    }
}

try {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        fail(405, 'invalid_method');
    }

    $contentType = isset($_SERVER['CONTENT_TYPE']) && is_string($_SERVER['CONTENT_TYPE'])
        ? strtolower($_SERVER['CONTENT_TYPE'])
        : '';

    if (strpos($contentType, 'multipart/form-data') === false) {
        fail(405, 'invalid_method');
    }

    if (!is_readable(APPLY_CONFIG_PATH)) {
        fail(500, 'server_error');
    }

    $config = require APPLY_CONFIG_PATH;

    if (!is_array($config)) {
        fail(500, 'server_error');
    }

    $allowedOrigins = isset($config['allowed_origins']) && is_array($config['allowed_origins'])
        ? $config['allowed_origins']
        : [];

    if (!check_origin($allowedOrigins)) {
        fail(403, 'invalid_origin');
    }

    if (trim(post_value('website')) !== '') {
        ok();
    }

    $maxCvBytes = (int) ($config['max_cv_bytes'] ?? DEFAULT_MAX_CV_BYTES);

    if ($maxCvBytes <= 0 || $maxCvBytes > DEFAULT_MAX_CV_BYTES) {
        $maxCvBytes = DEFAULT_MAX_CV_BYTES;
    }

    define('MAX_CV_BYTES', $maxCvBytes);

    $fullNameRaw = post_value('fullName');
    $emailRaw = trim(post_value('email'));
    $phoneRaw = post_value('phone');
    $countryRaw = post_value('country');
    $targetRaw = post_value('target');
    $messageRaw = post_value('message');
    $consentRaw = post_value('consent');
    $localeRaw = post_value('locale');

    $replyEmail = filter_var($emailRaw, FILTER_VALIDATE_EMAIL);

    if (
        trim($fullNameRaw) === '' ||
        $replyEmail === false ||
        trim($phoneRaw) === '' ||
        trim($countryRaw) === '' ||
        trim($targetRaw) === '' ||
        !in_array($consentRaw, ['1', 'on', 'true'], true)
    ) {
        fail(422, 'validation');
    }

    $fullName = clean_text($fullNameRaw, 120);
    $email = clean_text($emailRaw, 254);
    $phone = clean_text($phoneRaw, 32);
    $country = clean_text($countryRaw, 100);
    $target = clean_text($targetRaw, 100);
    $message = clean_text($messageRaw, 5000);
    $locale = in_array($localeRaw, ['fr', 'en', 'ar'], true) ? $localeRaw : 'fr';

    if ($fullName === '' || $email === '' || $phone === '' || $country === '' || $target === '') {
        fail(422, 'validation');
    }

    if (!isset($_FILES['cv']) || !is_array($_FILES['cv'])) {
        fail(422, 'file_missing');
    }

    $cv = $_FILES['cv'];
    $uploadError = (int) ($cv['error'] ?? UPLOAD_ERR_NO_FILE);

    if ($uploadError === UPLOAD_ERR_INI_SIZE || $uploadError === UPLOAD_ERR_FORM_SIZE) {
        fail(413, 'file_too_large');
    }

    if ($uploadError === UPLOAD_ERR_NO_FILE) {
        fail(422, 'file_missing');
    }

    if ($uploadError !== UPLOAD_ERR_OK) {
        fail(500, 'server_error');
    }

    $tmpPath = isset($cv['tmp_name']) && is_string($cv['tmp_name']) ? $cv['tmp_name'] : '';
    $originalName = isset($cv['name']) && is_string($cv['name']) ? $cv['name'] : '';

    if ($tmpPath === '' || !is_uploaded_file($tmpPath)) {
        fail(422, 'file_missing');
    }

    $declaredSize = (int) ($cv['size'] ?? 0);
    $actualSize = @filesize($tmpPath);

    if ($declaredSize > MAX_CV_BYTES || $actualSize === false || $actualSize > MAX_CV_BYTES) {
        fail(413, 'file_too_large');
    }

    if ($actualSize <= 0) {
        fail(422, 'file_missing');
    }

    $extension = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));

    if (!in_array($extension, ['pdf', 'doc', 'docx'], true)) {
        fail(415, 'file_type');
    }

    if (!function_exists('finfo_open')) {
        fail(500, 'server_error');
    }

    $finfo = finfo_open(FILEINFO_MIME_TYPE);

    if ($finfo === false) {
        fail(500, 'server_error');
    }

    $mime = strtolower((string) finfo_file($finfo, $tmpPath));
    finfo_close($finfo);

    $allowedMimes = [
        'pdf' => ['application/pdf'],
        'doc' => [
            'application/msword',
            'application/cdfv2',
            'application/x-ole-storage',
            'application/octet-stream'
        ],
        'docx' => [
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/zip',
            'application/x-zip-compressed'
        ]
    ];

    if (!isset($allowedMimes[$extension]) || !in_array($mime, $allowedMimes[$extension], true)) {
        fail(415, 'file_type');
    }

    if ($extension === 'pdf' && !has_file_signature($tmpPath, '%PDF-')) {
        fail(415, 'file_type');
    }

    if (
        $extension === 'doc' &&
        !has_file_signature($tmpPath, "\xD0\xCF\x11\xE0\xA1\xB1\x1A\xE1")
    ) {
        fail(415, 'file_type');
    }

    if ($extension === 'docx' && !is_docx_archive($tmpPath)) {
        fail(415, 'file_type');
    }

    $smtpHost = trim((string) ($config['smtp_host'] ?? ''));
    $smtpUser = trim((string) ($config['smtp_user'] ?? ''));
    $smtpPass = (string) ($config['smtp_pass'] ?? '');
    $fromEmail = trim((string) ($config['from_email'] ?? ''));
    $fromName = trim((string) ($config['from_name'] ?? 'Jobaura International'));
    $toEmail = trim((string) ($config['to_email'] ?? ''));
    $smtpPort = (int) ($config['smtp_port'] ?? 465);
    $smtpSecure = strtolower(trim((string) ($config['smtp_secure'] ?? 'ssl')));
    $rateLimitDir = trim((string) ($config['rate_limit_dir'] ?? sys_get_temp_dir()));
    $backupDir = trim((string) ($config['backup_dir'] ?? ''));
    $retentionDays = (int) ($config['backup_retention_days'] ?? DEFAULT_BACKUP_RETENTION_DAYS);

    if (
        $smtpHost === '' ||
        $smtpUser === '' ||
        $smtpPass === '' ||
        filter_var($fromEmail, FILTER_VALIDATE_EMAIL) === false ||
        filter_var($toEmail, FILTER_VALIDATE_EMAIL) === false ||
        count($allowedOrigins) === 0
    ) {
        fail(500, 'server_error');
    }

    if ($rateLimitDir === '') {
        $rateLimitDir = sys_get_temp_dir();
    }

    if ($retentionDays <= 0) {
        $retentionDays = DEFAULT_BACKUP_RETENTION_DAYS;
    }

    $requireBase = __DIR__ . DIRECTORY_SEPARATOR . 'lib' . DIRECTORY_SEPARATOR . 'phpmailer' . DIRECTORY_SEPARATOR;

    if (
        !is_readable($requireBase . 'Exception.php') ||
        !is_readable($requireBase . 'PHPMailer.php') ||
        !is_readable($requireBase . 'SMTP.php')
    ) {
        fail(500, 'server_error');
    }

    require $requireBase . 'Exception.php';
    require $requireBase . 'PHPMailer.php';
    require $requireBase . 'SMTP.php';

    $ip = isset($_SERVER['REMOTE_ADDR']) && is_string($_SERVER['REMOTE_ADDR'])
        ? $_SERVER['REMOTE_ADDR']
        : 'unknown';
    $ipHash = hash('sha256', $ip);
    check_rate_limit($rateLimitDir, $ipHash);

    if ($backupDir !== '') {
        backup_cv($backupDir, $tmpPath, $extension);
    }

    if ($smtpSecure === 'ssl' || $smtpSecure === 'smtps') {
        $encryption = PHPMailer::ENCRYPTION_SMTPS;
    } elseif ($smtpSecure === 'tls' || $smtpSecure === 'starttls') {
        $encryption = PHPMailer::ENCRYPTION_STARTTLS;
    } else {
        fail(500, 'server_error');
    }

    $subject = '[Candidature] ' . header_value($fullNameRaw, 80) . ' - ' . header_value($countryRaw, 80);

    $body = "Nouvelle candidature spontanée\n\n";
    $body .= "Nom : " . $fullName . "\n";
    $body .= "Email : " . $email . "\n";
    $body .= "Téléphone : " . $phone . "\n";
    $body .= "Pays de résidence : " . $country . "\n";
    $body .= "Pays ou offre visé : " . $target . "\n";
    $body .= "Langue du site : " . $locale . "\n";
    $body .= "Date : " . date('Y-m-d H:i:s') . "\n\n";
    $body .= "Message :\n" . ($message === '' ? '(aucun)' : $message) . "\n";

    $mail = new PHPMailer(true);

    try {
        $mail->SMTPDebug = 0;
        $mail->isSMTP();
        $mail->Host = $smtpHost;
        $mail->SMTPAuth = true;
        $mail->Username = $smtpUser;
        $mail->Password = $smtpPass;
        $mail->SMTPSecure = $encryption;
        $mail->Port = $smtpPort;
        $mail->CharSet = 'UTF-8';
        $mail->isHTML(false);

        $mail->setFrom($fromEmail, header_value($fromName, 100));
        $mail->addAddress($toEmail, 'Jobaura International');
        $mail->addReplyTo(header_value((string) $replyEmail, 254), header_value($fullNameRaw, 100));
        $mail->addAttachment($tmpPath, attachment_name($fullNameRaw, $extension));

        $mail->Subject = $subject;
        $mail->Body = $body;

        $mail->send();
    } catch (PHPMailerException $exception) {
        fail(502, 'mail_failed');
    }

    if ($backupDir !== '') {
        cleanup_backups($backupDir, $retentionDays);
    }

    ok();
} catch (Throwable $exception) {
    fail(500, 'server_error');
}
