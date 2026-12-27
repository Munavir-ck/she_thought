# FAVORA

Phase 1.5 is a single-page Next.js storefront for six shoppable women's looks. The wardrobe is illustrative. There is no checkout, account system, inventory service or order submission.

## Vercel preview

1. Push the current branch with `git push origin main` to [FAVORA on GitHub](https://github.com/muhsiiii/Luxury-Clothing-Brand).
2. Open [New Project](https://vercel.com/new/import) and sign in with GitHub. Select your personal Hobby workspace for non-commercial testing. Review [Hobby eligibility](https://vercel.com/pricing) before commercial use.
3. Under **Import Git Repository**, find `muhsiiii/Luxury-Clothing-Brand` and select **Import**. If prompted, grant GitHub access only to this repository.
4. Name the project `favora-preview`. Use the **Next.js** preset, repository root (`./`) and default install, build and output settings. No environment variables are required. Select **Deploy**.
5. When the deployment is **Ready**, check that the production branch is `main`. Copy the assigned HTTPS address from **Domains**. Run `curl.exe -sS -o NUL -w "%{http_code}" https://YOUR-DOMAIN.vercel.app/` in PowerShell with the assigned domain and verify HTTP 200. Open the same link on your phone and check the runway, shopping bag and reload. Each device has its own local saved items.

All runtime images use root-relative paths under `/looks/`. Match filename case exactly and commit new assets in `public/looks/` alongside the corresponding data changes.

## Local preview

Use Node.js 22 or newer and npm. Run these commands from the project folder.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [the runway](http://127.0.0.1:3000). Drag, swipe, use the arrows or select a specific look. Select a plus sign to shop a piece, or use **Shop the look** to review the outfit. The full-look action adds one of each piece after all required sizes are selected. The bag groups identical product, size and color combinations.

The bag and wishlist use the browser storage key `favora.shop.v1` on the current origin. An incognito window or a different hostname has separate storage. When storage is disabled the current page still works in memory.

## Editing the collection

- [Look data](src/data/looks.ts) holds product details, sample prices in USD, colors, sizes, image paths and pin positions. Keep product IDs unique and stable for saved bags.
- [Photography](docs/photography.md) covers dimensions, replacement steps and generation prompts. All imagery is local in [public/looks](public/looks).
- [Runway](src/components/use-runway.ts) calculates each pose in a continuous loop with a damped spring. CSS perspective projects the models onto a common floor. The five-second timer stops while interacting, and reduced motion disables autoplay and spring travel.
- [Panels](src/components/panels.tsx) contain product details, the current runway's clothing and accessory lists, the look grid, wishlist and bag. Framer Motion animates the shopping UI.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
```

With the preview running, use `npm test` in a second terminal. The Playwright smoke tests use installed Google Chrome and fresh browser profiles. Set `FAVORA_URL` to test another local port. To serve a production build separately, use `npm start -- --hostname 127.0.0.1 --port 3010`.
# she_thought
