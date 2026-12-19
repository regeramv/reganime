function normalizeEmail(email: string): string {
 return email.trim().toLowerCase();
}

/**
 * Admin access is fail-closed: if the allowlist is missing or empty, no account
 * is authorized. Emails are compared exactly after trimming and lowercasing.
 */
export function isAdminEmail(email: string | null | undefined): boolean {
 if(!email)return false;
 const allowed=(process.env.ADMIN_GOOGLE_EMAILS ?? '')
  .split(',')
  .map(normalizeEmail)
  .filter(Boolean);
 return allowed.includes(normalizeEmail(email));
}
