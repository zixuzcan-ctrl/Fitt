# Firebase Security Specification - Fittverse Gym

## 1. Data Invariants
- Site settings must always contain prices, social links, branding, and gallery.
- Gallery is an array of valid image URLs.
- Only authenticated admins can modify site settings.
- Anyone can read site settings.

## 2. The "Dirty Dozen" Payloads (Red Team Test cases)
1. Unauthenticated write to `/settings/global`.
2. Authenticated non-admin write to `/settings/global`.
3. Admin write to `/settings/global` with missing `prices` field.
4. Admin write to `/settings/global` with invalid `accentColor` (not a string).
5. Admin write to `/settings/global` with extremely large gallery array (DoS attempt).
6. Admin write to `/settings/global` with invalid data types for `socialLinks`.
7. Attempting to delete the `settings/global` document.
8. Attempting to create a new document in `/settings/` other than `global`.
9. Attempting to update `logoText` to a 10MB string.
10. Attempting to inject a "ghost field" into the settings document.
11. Attempting to spoof admin email without verification.
12. Attempting a batch write that bypasses individual document validation.

## 3. Test Runner (Drafting Rules)
Rules will enforce:
- `read` is public.
- `write` requires `isAdmin()` check.
- `isAdmin()` checks if user email is `proplayerf717@gmail.com` AND `email_verified` is true.
- `isValidSettings()` validates schema.
