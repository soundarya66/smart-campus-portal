README-FIRST — Rajeev Institute of Technology

1. Extract ZIP; open its folder in VS Code.
2. Use the Live Server extension to run index.html (avoid file://).
3. Create a project at https://supabase.com.
4. Supabase SQL Editor → New query → paste database.sql → Run.
5. Project Settings → API: copy Project URL and anon/public key (not service_role/secret).
6. Paste both into config.js, replacing the YOUR_ placeholders.
7. Test the relevant registration page with valid data. Success appears only after database insert succeeds.
8. View saved rows in Supabase → Table Editor → student_registrations. Public visitors have insert permission only, no read/edit/delete policy.

GitHub Pages: create a separate repository for this project; upload this folder's contents; Settings → Pages → Deploy from branch → main → /(root). GitHub Pages hosts the frontend; Supabase stores registration data. The published URL appears in Settings → Pages, usually https://USERNAME.github.io/REPOSITORY/.

Test: visit every navigation link, test empty/invalid submissions, configure Supabase and submit valid test data, verify the row in Table Editor, check mobile layout. Images use externally hosted Unsplash URLs and need internet access.

Security: anon/public key is intended for frontend. Never expose service_role/secret keys. RLS is enabled; only anonymous INSERT is allowed. Use test data for demos and add spam protection/server validation for production.
Website deployment update
