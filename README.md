# Tech Field Solution website

The public site for techfieldsolution.com (Next.js 16, App Router, deployed on Vercel). Every public page is built as static HTML from files in this repo. The admin panel at `/admin` only handles what changes on its own: contact inquiries, job openings, job applications and media uploads (MongoDB).

## Run it

```bash
npm install
cp .env.example .env.local   # fill in MongoDB, auth secret, Resend, Cloudinary
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

## Editing content

Content lives in the repo, so every change is versioned and goes live on the next deploy (about 1–2 minutes after a push to `main`).

| What | Where | Notes |
| --- | --- | --- |
| Blog posts | `content/blog/<slug>.md` | Front matter (title, excerpt, date, category, image, tags, `featured`) + Markdown body. The file name is the URL. |
| Case studies | `content/projects/<slug>.md` | All fields in front matter; `order` sets the position, `featured` highlights it. Leave `results` and `testimonial` out unless they are real. |
| Services | `src/content/services.ts` | One entry per `/services/<slug>` page, including features, process and FAQs. |
| Homepage FAQs | `src/content/faqs.ts` | Also emitted as FAQ structured data. |
| Team | `src/content/team.ts` | Shown on `/about`. |
| Testimonials | `src/content/testimonials.ts` | The homepage section hides itself while this is empty. Real, attributable quotes only. |
| Homepage counters | `src/content/stats.ts` | Keep them true. |
| Site name, contact details, navigation | `src/config/site.ts` | `url` is the canonical host (www). |

Images go in `public/images/` (WebP, ideally under 150 KB) or the Cloudinary media library in the admin.

The sitemap (`src/app/sitemap.ts`) and robots.txt (`src/app/robots.ts`) are generated from the same files, so new posts, projects and services appear there automatically.

## Layout

```
content/            blog posts and case studies (Markdown)
src/content/        structured content (services, FAQs, team, testimonials, stats)
src/lib/content/    loaders that read the content files at build time
src/app/            routes; (admin)/admin is the admin panel, api/ the remaining APIs
src/components/     layout, sections and UI
```
