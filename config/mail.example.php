<?php

return [
    'smtp_host' => 'smtp.mail.ovh.net',
    'smtp_port' => 465,
    'smtp_secure' => 'ssl',
    'smtp_user' => 'contact@example.com',
    'smtp_pass' => 'change-me',
    'from_email' => 'contact@example.com',
    'from_name' => 'Jobaura International',
    'to_email' => 'recrutement@example.com',
    'allowed_origins' => [
        'https://jobaurainternational.com',
        'https://www.jobaurainternational.com'
    ],
    'rate_limit_dir' => sys_get_temp_dir(),
    'backup_dir' => '/home/jobaurc/backups/jobaura-cv',
    'backup_retention_days' => 90,
    'max_cv_bytes' => 5 * 1024 * 1024
];
