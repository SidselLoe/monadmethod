# Project Architecture Rules

- Keep page-specific navigation calls to action configurable through `Navigation` props, with the global default directing visitors to the Monad OS offer section (`/#offer`), as Sidsel decided in Nov 2026.
- Store Monad OS applications in the `applications` table; visitors can start records and save answers only with a private per-application token, while public reads and deletes remain blocked to protect applicant data.- Send application notification emails only from the notify-application function, which verifies the applicant's private token and stage before sending to the fixed owner address, so the browser can never choose recipients or content.
- Monad LTS applications live in the same `applications` table with `program = 'lts'` and notify via notify-application's `lts` stage, so Sidsel gets them through the same owner-email path as Monad OS.
- Render split-weight page headings with an explicit ExtraBold lead span and Regular remainder so the visual hierarchy stays consistent without altering copy.
- Keep `/monad-lts/preview` an unlisted, noindex copy of the Monad LTS page (no nav, footer or sitemap links); its added sections live in `src/components/sections/lts/` so the live page stays untouched.
- Use the exported `VideoCard` from `src/components/sections/MoreFromFounders.tsx` for every testimonial or case study film, so all video cards share one look and play behavior; `/monad-lts/preview` case studies are entries in the data array in `src/components/sections/lts/CaseStudy.tsx`.
- The 2027 Upgrade lives at `/2027` (signup) and `/2027/thank-you` (unlisted, noindex); keep its dates, links, Kit form id and workbook file in `src/data/upgrade2027.ts` so the pages never need editing when those change.
- End a page on the sky with `ClosingSky` from `src/components/sections/ClosingSky.tsx` and pass the words and button in as children; `FinalCTA` is the homepage use of it.
