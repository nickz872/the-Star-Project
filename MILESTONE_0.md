# Milestone 0 — Initial Seed Contract

The original static files remain in the repository as preservation references. The Next.js app uses the ported React landing components and the exact existing GLSL source. The production branch is not changed by the development branch.

## Run

```sh
npm install
npm run typecheck
npm run lint
npm run build
npm run dev
```

No environment variables are needed. Vercel preview builds use npm run verify (typecheck, lint, build). The brand assets were copied from the read-only WebHub-Apps repository; see public/assets/font-license.txt and icons-license.txt.

## Scope
- Public routes expose real project information and expressly illustrative feed content.
- Auth/private route shells are inert: no account or case-data processing. Their metadata is noindex/nofollow. Robots exclusion is not a security boundary; authentication/RLS/data isolation are required in M1 before storing or exposing private information.
- No Supabase SDK, AI SDK, provider calls, persistence, schemas, communications, billing, posting, or moderation logic is in scope.
- Only explicit major navigation uses the Universe Transition; controls like FAQ/filter/reactions remain independent. Native browser history cancels an in-flight transition.
- The shader at src/components/universe/shader.ts is identical to the original js/shader.js. The typed adapter keeps the original animation timing, reduced-motion bypass, fallback, and cleanup; context restoration reinitializes GPU resources.
- Public sitemap and metadata are explicit. Preview protection and actual authorization must be validated before production publication.

## Verification contract
0.1: Confirm typecheck, lint, build, all 12 original landing sections, mobile layout, preserved preview and brand assets.
0.2: Browser check major navigation, midpoint route commit, WebGL fallback, reduced motion, and minor controls not triggering animation.
0.3: Verify routes, server-rendered metadata, JSON-LD, public-only sitemap, robots disallow and noindex private/auth shells.

Stop after Milestone 0; independent human verification is required. No subsequent milestone implementation is authorized here.
