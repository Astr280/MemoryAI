# Enable Google authentication

1. Create a Supabase project, then run `schema.sql` in its SQL editor.
2. In Supabase **Authentication → URL Configuration**, add your Vercel URL and `http://localhost:3000` as redirect URLs, including `/auth/callback`.
3. In Google Cloud Console, create an OAuth Web Client. Add `https://<project-ref>.supabase.co/auth/v1/callback` as an authorized redirect URI.
4. In Supabase **Authentication → Providers → Google**, enable Google and add the Google client ID and secret.
5. Add these values to both `.env.local` and Vercel project environment variables:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
OPENAI_API_KEY # optional; required only for cloud RAG
```

The login page calls `signInWithOAuth({ provider: 'google' })`; the callback exchanges the PKCE code for a secure Supabase session. The schema’s RLS policies isolate every user’s data.
