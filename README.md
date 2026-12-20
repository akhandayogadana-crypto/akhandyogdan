# Akhand Yogdan Portal – Starter

## Included
- Email/password member signup and login (Supabase Auth)
- Member membership application form
- Member can view their own applications
- Admin dashboard for users whose `profiles.role` is `super_admin` or `staff_admin`
- Hindi/English interface toggle
- Navy blue, white and saffron theme

## Configuration
`app.js` contains the Supabase Project URL and the Publishable Key supplied for this project.
Only a publishable key belongs in browser code. Never add a Supabase Secret key or legacy `service_role` key to this project, GitHub, or Cloudflare Pages.

## Before publishing
1. Confirm the SQL setup and RLS policies are installed in Supabase.
2. Confirm the Super Admin profile has `role='super_admin'` and `status='active'`.
3. Test member signup with a separate email address.
4. Confirm email verification works.
5. Test member submission and verify the member sees only their own application.
6. Test admin approval while logged in as Super Admin.
7. Configure Supabase Authentication URL Configuration after the final Cloudflare Pages URL exists.

## Important limitations in this starter
- Approval changes application status only. It does not yet issue a sequential membership number or create a printable ID card.
- Public signup creates a normal `member` profile via the database trigger. Never let a signup form choose a role.
- This is a starter frontend, not a complete production audit. Keep RLS enabled and test policies before public launch.
