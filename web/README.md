# Homepage

Marketing site for docassay. Next.js, TypeScript, and Tailwind CSS. The page is static: it does not call the Python or TypeScript packages.

The Docusaurus documentation stays in `docs/`. The npm package stays in `js/`.

```bash
npm ci
npm run lint && npm run typecheck && npm run build && npm test
npm run dev
```

`npm test` reads `out/index.html`, so run the build first.

`public/golden-scorecard.png` is a copy of `docs/static/img/golden-scorecard.png`. Replace the copy when that scorecard changes.
