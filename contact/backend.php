<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

require_once __DIR__ . '/vendor/autoload.php';

function config(): array
{
    $env = parse_ini_file(__DIR__ . '/.env', false, INI_SCANNER_RAW);
    $missing = [];
    foreach (['DB_HOST','DB_PORT','DB_NAME','DB_USER','DB_PASSWORD','SMTP_HOST',
              'SMTP_PORT','SMTP_USERNAME','SMTP_PASSWORD','MAIL_TO','MAIL_COPY'] as $key) {
        if (($env[$key] ?? '') === '') {
            $missing[] = $key;
        }
    }
    if ($missing) {
        throw new RuntimeException('Missing settings in samudra-contact/.env: ' . implode(', ', $missing));
    }
    return $env;
}

function database(array $env): PDO
{
    $dsn = "mysql:host={$env['DB_HOST']};port={$env['DB_PORT']};dbname={$env['DB_NAME']};charset=utf8mb4";
    $db = new PDO($dsn, $env['DB_USER'], $env['DB_PASSWORD'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::ATTR_TIMEOUT => 5,
    ]);
    $db->exec("SET time_zone = '+00:00'");
    return $db;
}

function validateEnquiry(array $data): array
{
    $fields = [];
    foreach (['Name'=>100,'Company'=>150,'Email'=>254,'Phone'=>40,
              'Vessel'=>150,'Category'=>80,'Requirements'=>4000] as $name=>$limit) {
        $raw = $data[$name] ?? '';
        if (!is_string($raw) || mb_strlen($raw, 'UTF-8') > $limit ||
            str_contains($raw, chr(0)) || ($name !== 'Requirements' && strpbrk($raw, "\r\n") !== false)) {
            throw new InvalidArgumentException("Check the $name field.");
        }
        $fields[strtolower($name)] = trim($raw);
    }
    if ($fields['name'] === '' || $fields['requirements'] === '' ||
        !filter_var($fields['email'], FILTER_VALIDATE_EMAIL)) {
        throw new InvalidArgumentException('Enter your name, valid email and requirements.');
    }
    if (!in_array($fields['category'], ['LSA Equipment','FFA Equipment','Other Marine Safety Equipment',
        'Marine Services','Gas Detector Calibration','Calibration & Instrumentation'], true)) {
        throw new InvalidArgumentException('Select an enquiry category.');
    }
    return $fields;
}

function saveEnquiry(PDO $db, array $fields, string $source): int
{
    $recent = $db->prepare('SELECT COUNT(*) FROM contact_enquiries WHERE source_hash = :source
                            AND created_at >= :cutoff');
    $recent->execute(['source'=>$source, 'cutoff'=>gmdate('Y-m-d H:i:s', time()-600)]);
    if ((int)$recent->fetchColumn() >= 5) {
        throw new OverflowException('Please wait ten minutes before sending another enquiry.');
    }
    $insert = $db->prepare('INSERT INTO contact_enquiries
        (name,company,email,phone,vessel,category,requirements,source_hash)
        VALUES (:name,:company,:email,:phone,:vessel,:category,:requirements,:source_hash)');
    $insert->execute($fields + ['source_hash'=>$source]);
    return (int)$db->lastInsertId();
}

function sendCopies(PDO $db, array $env, int $id, ?callable $deliver = null): bool
{
    $query = $db->prepare('SELECT * FROM contact_enquiries WHERE id = ?');
    $query->execute([$id]);
    $row = $query->fetch(PDO::FETCH_ASSOC);
    if (!$row) {
        throw new RuntimeException('Unknown enquiry');
    }
    $body = "Samudra Safety Solutions - Enquiry #$id\n\n";
    foreach (['name','company','email','phone','vessel','category','requirements'] as $key) {
        $body .= ucfirst($key) . ': ' . $row[$key] . "\n";
    }
    $ok = true;
    foreach (['MAIL_TO'=>'mailed_to_at','MAIL_COPY'=>'mailed_copy_at'] as $recipient=>$column) {
        if ($row[$column] !== null) continue;
        try {
            $mail = new PHPMailer(true);
            $mail->isSMTP();
            $mail->Host = $env['SMTP_HOST'];
            $mail->Port = (int)$env['SMTP_PORT'];
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
            $mail->SMTPAuth = true;
            $mail->Username = $env['SMTP_USERNAME'];
            $mail->Password = $env['SMTP_PASSWORD'];
            $mail->Timeout = 8;
            $mail->CharSet = 'UTF-8';
            $mail->setFrom($env['SMTP_USERNAME'], 'Samudra Safety Solutions');
            $mail->addReplyTo($row['email'], $row['name']);
            $mail->addAddress($env[$recipient]);
            $mail->Subject = "Marine enquiry #$id - " . $row['category'];
            $mail->Body = $body;
            if ($deliver) {
                $deliver($mail);
            } else {
                $mail->send();
            }
            $db->prepare("UPDATE contact_enquiries SET $column = UTC_TIMESTAMP() WHERE id = ?")->execute([$id]);
        } catch (Throwable $e) {
            if ($deliver === null) {
                error_log("Contact delivery failed for #$id ($recipient)");
            }
            $ok = false;
        }
    }
    return $ok;
}
