# SutraNex

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npm run typecheck`, and `npm run build` to check the site.

Copy `.env.example` to `.env.local` and set `SITE_URL` to the public origin, `CONTACT_EMAIL` to the project inbox, and `WHATSAPP_NUMBER` to an international number including its country code. Set `LINKEDIN_URL` and `INSTAGRAM_URL` to the agency’s profile URLs if available. Contact links activate when configured. The inquiry form opens a prefilled email through `CONTACT_EMAIL`, uses WhatsApp if only `WHATSAPP_NUMBER` is set, or prepares a copyable draft if neither is set. The public origin enables canonical URLs, social previews, and sitemap entries.

Edit `src/data/projects.ts` to add portfolio entries. Use the appropriate project label and supply a live URL only for published work. The built-in detail page uses the project’s slug unless you supply a custom details URL.

The homepage links to the service pages in `src/data/services.ts`. Edit package inclusions and homepage answers in `src/data/packages.ts`. Service and package inquiry links carry the selected topic into the form.

Set `SITE_URL` to the final HTTPS origin before the production build. The sitemap includes the homepage, service pages, and project pages. Check `/robots.txt` and `/sitemap.xml` at that origin and submit the sitemap through the search webmaster tools you use.
