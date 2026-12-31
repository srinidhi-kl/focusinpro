<?php
/**
 * Optional SMTP Configuration Template for Focusin Production (Hostinger)
 *
 * Copy this file directly onto Hostinger as `smtp-config.php` (never commit real passwords to Git).
 * Recommended for Google Workspace (focusinpro.com MX -> SMTP.GOOGLE.com):
 *   1. Enable 2-Step Verification on your Google Workspace mailbox.
 *   2. Create a 16-character App Password at https://myaccount.google.com/apppasswords
 *   3. Fill in smtp_user, smtp_pass, and from_email below.
 */

return [
    // Change to 'Keerthi@Focusinpro.com' once testing is complete
    'recipient_email' => 'mr.nidhikl@gmail.com',

    // Must match the authenticated SMTP account for best Gmail/DMARC deliverability
    'from_email'      => 'Keerthi@Focusinpro.com',
    'from_name'       => 'Focusin Production Website',

    // Google Workspace SMTP (or use 'smtp.hostinger.com' for a Hostinger mailbox)
    'smtp_host'       => 'smtp.gmail.com',
    'smtp_port'       => 465,
    'smtp_encryption' => 'ssl',
    'smtp_user'       => 'Keerthi@Focusinpro.com',
    'smtp_pass'       => 'REPLACE_WITH_16_CHAR_APP_PASSWORD',
];
