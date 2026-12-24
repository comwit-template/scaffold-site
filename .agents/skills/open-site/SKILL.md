---
name: open-site
description: Turn the sample scaffolding homepage into the owner's own site. Fits the name, logo letters, colors, English titles, copy, scaffold kinds, values behind the rough area, site records, contact details, tab title and share image to the company, connects database and storage, copies the content into them, prepares the admin and switches the site to receive real inquiries. Use when the user sends the setup message with their company details, asks to fit the site to their company, connect a database or storage, edit the homepage in the admin, receive real inquiries, or asks why the admin is closed or an inquiry did not arrive.
---

# Open the site

The tables, migration and admin already exist; only the database and storage are not
connected. What visitors see now is a sample from `src/lib/sample-site`, and an inquiry
stays in the visitor's own browser. This skill makes that sample the owner's site, then
moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with company details, or "우리 업체에 맞게 바꿔 줘": fit the site first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:site` succeeds with 0 new records (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SITE_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and `company` in
   `src/lib/sample-site/content.ts`. Note what is filled in, what is blank and what still says
   HIGHFRAME or a placeholder. If the site is already live, change it in the admin instead of
   the sample file and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank lines,
   the owner's name and business number for the footer, a logo and photos of their own work
   if they have any, how long inquiries are kept, and the admin email and password (step 9).
   Do not ask again for what was given. If the owner says to decide or leaves something open,
   keep the sample there and list it at the end. Keep working on what is already known.
3. **Fit the site to the company.** Change every place in the table below, run `pnpm test`,
   then open the home, `/services`, one record and `/contact` at 1440px and 390px.
   `grep -rn "HIGHFRAME" src public docs/brand` must find nothing.
4. **Say what will happen.** A database and a public photo storage will be created, the
   homepage copied in, and the site switched to receive real inquiries at the end. The setup
   message or a request to connect is the approval for the remaining steps, migration
   included: go on without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Call the Comwit MCP `setup_database`, then `setup_storage` with
   `"public": true`, and run every returned `nextSteps`. On `not_ready`, recheck
   `list_cloud_resources` at the interval it returns. Keep the existing `schema.ts`,
   `src/server/db/index.ts`, `src/server/storage/index.ts` and `src/lib/image.ts`.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the homepage.** Run `pnpm seed:site`. It uploads 25 pictures in two sizes and
   registers 5 site records, the 5 kinds of scaffold, the values behind the rough area, the
   company details, first screen and guidance text.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SITE_MODE=live`, a long random `ADMIN_AUTH_SECRET` if missing (changing it
   signs everyone out), and the admin path. `pnpm admin:path` writes the path to `.env`;
   register the same `NEXT_PUBLIC_ADMIN_BASE_PATH` in `upsert_envs`. Also register the live
   address as `SITE_URL` in `upsert_envs` if it is missing or the domain changed.
9. **Admin account.** The owner chooses the login email and password. Put them in `.env` as
   `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD` and run `pnpm admin:create`, which
   removes both lines. Follow `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the home, one record and the contact form with what
   you checked in step 3 (or the sample). Send one test inquiry with a photo, find it in the
   admin, then delete it. Run `pnpm run validate` and `pnpm test`, commit, push, publish and
   open the live site.

## What to change for the company

Use only what the owner gave. Never invent accident-free days, certificates, rankings,
registration numbers, reviews or years in business; leave out what is unknown and list it at the end.

| What | Where |
| --- | --- |
| Name and logo letters, phone, email, address, hours, area, owner, business and registration number | `company` in `src/lib/sample-site/content.ts`. Header, footer and the large name at the bottom follow it. |
| First screen: large title and the line below | `hero` in the same file. Two short lines, English or the owner's words, 10 letters each. |
| First screen photo | `hero.wide` and `hero.tall`. The letters stand behind the scaffold because `front` is the same photo with the sky removed. For a photo with a plain blue sky, run `node scripts/cut-sky.mjs <photo.png> <name>` and set `--deck-1` and `--deck-2` in `src/services/app/page/home/hero.module.css` to where its decks are. For any other photo set `front` to `null`. |
| Scaffold kinds | `services` in the same file. Remove the kinds they do not take, and change `kind` in `works` to match. |
| Floor height, distance from wall to outer edge, largest size, note | `scaffold` in the same file |
| Prices | Only when given: say them in `scaffold.note` (60 characters). Otherwise keep "가격은 현장을 보고 정해요". |
| What is checked before a quote | `check` in the same file |
| Site records | `works` in the same file. Replace the sample records; do not mix them with real ones. A record needs a before and a set-up photo taken from the same spot; a third photo after it is taken down is optional. `size` is the area in m²; set `building` only when the scaffold goes around the building. |
| English titles, menu names, form choices, consent and how long inquiries are kept | `src/lib/site/copy.ts` |
| Tab title and search description | `src/lib/seo/site-config.ts` |
| Colors | The `:root` block at the top of `src/app/globals.css`, `themeColor` in `src/app/layout.tsx` and `src/app/manifest.ts`, the building in `src/lib/components/scaffold/scaffold.module.css`. Keep text contrast at 4.5:1 or more. |
| Heading font | The `@fontsource-variable` package imported in `src/app/layout.tsx` and `.storybook/preview.tsx`, and `--font-display` |
| Photos | Owner's photos through `node scripts/photos.mjs`. Without photos keep the sample ones and give the owner the list of what to replace: first screen, kinds, records, the sky behind the phone number. |
| Mark in the admin | `src/lib/components/brand-mark.tsx` |
| Favicon, app icon | `pnpm brand:icons <square picture>` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `public/og.png` |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:site` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded photos. |
| Photos point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any work is registered. |
| "아직 업체 정보를 넣지 않았어요" after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SITE_MODE` out, publish, finish step 7, then switch again. |
| A rerun did not change something | Intended: saved details and existing works are never overwritten, and deleted works stay deleted. Edit them in the admin. |
| An inquiry arrives without photos | The inquiry is saved before its photos on purpose. Check the storage binding; the visitor was told how many photos failed. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live site looks like the one just checked. Give the full admin address and say where
  things are: 문의 for inquiries, 현장 기록 for the photos of each site, 세워 보기 for the values
  behind the rough area and the sizes visitors can pick, 업체 정보와 화면 for everything else.
- New inquiries do not send a message anywhere. The owner opens 문의 to see them.
- The five site records are made up and the photos are AI-made. Replace or hide them before
  customers visit.

## Do not

- Do not switch to live before step 7 succeeds.
- Do not edit `src/lib/sample-site` to change a live site. Use the admin.
- Do not delete `src/lib/sample-site` or `public/site`: tests, stories and the seed use them.
