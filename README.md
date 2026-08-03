<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/579f1f3d-cf14-4639-8cf8-481e9f17c006

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env.local` and set your secrets.
   - `GEMINI_API_KEY` for Gemini AI API access
   - `VITE_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_URL` from your Supabase project
   - `VITE_SUPABASE_ANON_KEY` or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from Supabase project settings
4. Run the app locally:
   `npm run dev`

## Deploy to Vercel

1. Commit your code and push it to GitHub.
2. In Vercel, import the repository.
3. Set the following Environment Variables in the Vercel dashboard:
   - `GEMINI_API_KEY`
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Use the default Vercel build command:
   `npm run build`
5. Set the output directory to:
   `dist`

> Note: This app currently persists workout data locally in browser storage. Supabase is configured as optional storage/analytics support; you need to add Supabase client integration where you want remote persistence.
