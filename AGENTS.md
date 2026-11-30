# Project Architecture Rules

- Keep page-specific navigation calls to action configurable through `Navigation` props, with the global default directing visitors to the Monad OS offer section (`/#offer`), as Sidsel decided in Nov 2026.
- Store Monad OS applications in the `applications` table; visitors can start records and save answers only with a private per-application token, while public reads and deletes remain blocked to protect applicant data.- Send application notification emails only from the notify-application function, which verifies the applicant's private token and stage before sending to the fixed owner address, so the browser can never choose recipients or content.
- Monad LTS applications live in the same `applications` table with `program = 'lts'` and notify via notify-application's `lts` stage, so Sidsel gets them through the same owner-email path as Monad OS.
- The /monad-lts/apply helper (lts-helper function) answers only from fixed Monad LTS page details and marks anything else unanswered, so it never invents prices or terms; unanswered questions travel with the application.
- Render split-weight page headings with an explicit ExtraBold lead span and Regular remainder so the visual hierarchy stays consistent without altering copy.
