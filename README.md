# Nadeau's Ice Sculptures website concept

A concept redesign for Nadeau's Ice Sculptures, 7623 Roosevelt Road, Forest Park, Illinois. Built by Jason Kemp to show what a new site could do. It is not the company's live site. Nothing here books a date or charges a card, and nothing reaches Nadeau's own phone or email. Requests made on the forms go to the concept's own staff inbox at `/admin` (see "The forms and the staff inbox").

Every page shows this note: "Concept by Jason Kemp. Not the business's live site. Nothing here books or charges." The pages carry `noindex` so search engines skip them. The company's live site is https://www.nadeauice.com/.

## What it shows

The current site has the work: over 1,000 portfolio photos, a numbered catalog, posted dry ice prices and a quote form. This concept connects them.

- Every portfolio photo opens with a "Quote one like this" button. The quote request arrives with the photo attached.
- A quote form that asks for the date, event, venue, guests, kind of ice, a catalog number and a logo file.
- A quote starter on the first screen.
- The Ice House page: party room, tours and live demos, with one inquiry form. On the current site these sit at the bottom of the FAQ.
- Dry ice reservations for pickup, limited to the posted pickup days and hours, with the total shown.
- The FAQ in plain order, and the tray setup sheet as a table that reads on a phone.
- A staff inbox at `/admin` that collects all three forms: sign in, read each request with its photo, set a status, keep staff notes, see the dry ice pickups coming up, export a CSV.
- A bar of four buttons on phones: call, quote, dry ice, directions.

The look is a freezer at night: a dark room, clear slabs with bright cut edges, and one uplight color. The visitor can change the uplight color with the four dots in the hero.

## Folder map

```
index.html      All pages and all page copy. One file, switched by the address hash.
admin/index.html  The staff inbox page, served at /admin/.
config.js       Two settings that connect the forms and the inbox to the database. Empty means demo mode.
css/site.css    All styles. Colors and fonts are the tokens at the top.
css/admin.css   Styles for the staff inbox only.
js/site.js      Phone, dry ice prices and hours, the portfolio list, the forms and how they send.
js/admin.js     The staff inbox: sign in, list, filters, status, notes, export.
setup/supabase-setup.sql  Run once in Supabase to create the requests table and its access rules.
img/work/       Portfolio photos, large (up to 1400 px).
img/thumb/      The same photos, small (up to 720 px), used in grids.
img/before/     Four screenshots of the current site, used in the About panel.
img/favicon.svg A plain ice block drawn for this concept.
.nojekyll       Empty file that tells GitHub Pages to serve the folder as is.
README.md       This file.
```

There is no build step and no framework. Open `index.html` in a browser, or serve the folder with any static server.

## Pages

| Address | Page |
| --- | --- |
| `#home` or no hash | Home |
| `#work` | Portfolio. `#work/bars`, `#work/bridal` and so on open one category |
| `#quote` | Quote request |
| `#dry-ice` | Dry ice prices and pickup reservation |
| `#ice-house` | Party room, tours, live demos, address |
| `#faq` | FAQ and tray sizes |
| `admin/` | Staff inbox. Its own page, linked in the footer. The old `#admin` address forwards to it |

## How to edit

**Phone, dry ice prices and pickup hours.** The `SITE` block at the top of `js/site.js`. `dryDays` uses 0 for Sunday. `dryOpen` and `dryClose` are hours in decimals (16 is 4 pm). The open or closed line and the pickup form both read from it. The phone, address, prices and hours also appear as plain text in `index.html`, so search there for `366-3333`, `7623 Roosevelt`, `$25` and `9 am to 4 pm`.

**Portfolio.** The `PIECES` list in `js/site.js`, one line per photo: `id` (the file name in `img/work` and `img/thumb`), `cat`, `title`, `alt`, and the image sizes. Categories are the `CATS` list. The eight photos on the home page are also written in `index.html`.

**Wording.** Plain text in `index.html`. Each page starts with a comment such as `<!-- ================= FAQ ================= -->`.

**Colors and fonts.** The `:root` block at the top of `css/site.css`. `--glow` is the uplight color. The four uplight choices are the `data-led` rules right below it.

## Photos to replace before launch

All 46 portfolio photos were taken from the portfolio pages of nadeauice.com on December 5, 2026, so the preview shows Nadeau's own work. They were resized and saved as WebP. Replace each with the original file, with the owner's sign-off, before launch. Several show client logos or names. The owner should decide which of those can be shown.

| File (in `img/work` and `img/thumb`) | Category | Caption |
| --- | --- | --- |
| `skyline-blue.webp` | Wow factor | Skyline in ice |
| `linked-hearts.webp` | Bridal | Linked hearts |
| `logo-mountains.webp` | Promotion | Logo in color, with mountains |
| `bar-blossoms.webp` | Ice bars | Bar with frozen blossoms |
| `castle.webp` | Bridal | Castle, lit from inside |
| `seafood-tiers.webp` | Serving platters | Three tier seafood display |
| `snowflake-panel.webp` | Holidays | Snowflake panel |
| `checkerboard.webp` | Fun and games | Ice checkerboard |
| `angel-wings.webp` | Celebration | Wings with a halo |
| `dragon-45.webp` | Celebration | Dragon for 45 years |
| `ninety-years.webp` | Celebration | 90 years, etched |
| `fifty-rocks.webp` | Celebration | 50 Rocks |
| `carriage.webp` | Bridal | Carriage centerpiece |
| `flowers-in-ice.webp` | Bridal | Flowers frozen in the block |
| `claddagh.webp` | Bridal | Claddagh |
| `floral-panel.webp` | Bridal | Monogram with frozen flowers |
| `vase-flowers.webp` | Bridal | Ice vase, real flowers |
| `logo-blue-uplight.webp` | Promotion | Etched logo, blue uplight |
| `logo-ballroom.webp` | Promotion | Anniversary logo in a ballroom |
| `logo-letters.webp` | Promotion | Logo cut from the block |
| `gold-tree.webp` | Holidays | Gold filigree tree |
| `blue-star.webp` | Holidays | Blue star |
| `reindeer.webp` | Holidays | Reindeer |
| `reindeer-greeting.webp` | Holidays | Season's Greetings |
| `midnight-clock.webp` | Holidays | Clock for midnight |
| `platter-purple.webp` | Serving platters | Buffet display with a logo |
| `platter-tiered.webp` | Serving platters | Tiered tower |
| `platter-blue.webp` | Serving platters | Lit tray with a script name |
| `bar-blue.webp` | Ice bars | Bar with etched dancers |
| `bar-columns.webp` | Ice bars | Bar with fluted columns |
| `bar-frost.webp` | Ice bars | Bar with ice crystals |
| `bar-magenta.webp` | Ice bars | Monogram bar, magenta uplight |
| `bar-pink.webp` | Ice bars | Bar with vines frozen inside |
| `hero-diamond-luge.webp` | Beverage | Diamond bottle display |
| `drink-luge-pour.webp` | Beverage | Drink luge, mid pour |
| `bottle-fan.webp` | Beverage | Bottle fan |
| `rainbow-luge.webp` | Beverage | Rainbow bottle shelf |
| `bottle-color.webp` | Beverage | Bottle in full color |
| `skyline-green.webp` | Wow factor | Towers, green uplight |
| `giant-letters.webp` | Wow factor | Block letters, outdoors |
| `hanging-ice.webp` | Wow factor | Wall of hanging ice |
| `bar-install.webp` | Wow factor | Bar installation, mid build |
| `stacked-blocks.webp` | Wow factor | Stacked slab display |
| `ring-toss.webp` | Fun and games | Ring toss towers |
| `ice-pong.webp` | Fun and games | Ice pong table |
| `ice-shuffle.webp` | Fun and games | Lit game table |
Every photo above: replace with owner-supplied photo before launch.

The four files in `img/before/` are screenshots of nadeauice.com taken December 5, 2026 (home page, Promotion portfolio, quote form, the rentals section of the FAQ). They appear only in the "About this concept" panel. Remove them with the panel at launch.

The company's logo file is not used. The name is set in type.

**The uplight preview.** The four dots in the hero change the page's accent color. On the hero photo only, they also apply a color filter so the sculpture appears lit in that color. Every other photo is shown as it was taken.

## Where the facts came from

Checked on December 5, 2026.

- Address and phone, 7623 Roosevelt Road, Forest Park, IL 60130 and (708) 366-3333: nadeauice.com, the Visit Oak Park listing, the Forest Park Review.
- Email, info@nadeauice.com: nadeauice.com and the Visit Oak Park listing.
- Founded by Jim Nadeau, carving in the Chicagoland area since 1980: the FAQ on nadeauice.com and the Forest Park Review (June 5, 2018).
- "America's oldest, Chicago's best" and "oldest and largest full-time ice sculpting operation in the Midwest": the home page of nadeauice.com. Visit Oak Park also calls it the oldest ice sculpting operation in America.
- Designers, sculptors and CNC machines, and ice grown in the facility: nadeauice.com home page and FAQ.
- Block weights, carving time, how long a sculpture lasts, the 84 ton train, drainage, the $300 rush breakdown fee, the $100 cancellation fee, all sales final, and the special event insurance advice: the FAQ on nadeauice.com. These are policies. Confirm the wording with the owner.
- Dry ice prices (10 lb $25, 25 lb $50, 50 lb $95), call ahead, pickup 9 am to 4 pm Tuesday to Saturday: the dry ice page on nadeauice.com. The per pound figures are simple division.
- Party room, tours, festivals and live demos: the bottom of the FAQ page on nadeauice.com. Tours are also on the Visit Oak Park listing.
- Tray sizes and table space: the "Standard Tray Setup Infographic 2024" image on the trays page.
- Portfolio categories and the line "favorite pieces from over 40 years": the portfolio page.
- The fields on the current quote form (Name, Email, Phone, Subject, Message, Date, Type of Event, Description of Project, How did you hear about Nadeau's): the quote page.

Left off because they could not be confirmed: shop hours other than dry ice pickup, sculpture prices, lead times, delivery area and fees, party room rates and capacity, tour rates, and the names of clients.

## The forms and the staff inbox

The three forms (quote, dry ice, Ice House) check the entry and then save it as a request. The staff inbox at `/admin` lists the requests. It has two modes, set by `config.js`.

**Demo mode (both settings empty).** A request is saved to `localStorage` in the visitor's own browser under the key `nadeau.concept.inbox.v2`. Nothing leaves the browser. `/admin` has no login and shows only the requests made in that same browser, plus buttons to add samples or clear them. Each form says so.

**Connected (both settings filled in).** A request is saved to a Supabase database. Staff sign in at `/admin` with an email and password and see every request from every visitor, on any device. Each form says that the request goes to the concept's staff inbox and not to Nadeau's own phone or email. If the save fails, the form says so and gives the phone number. It never says "received" unless the request was stored.

In both modes a file picked in the quote form is not uploaded. Only its name is saved.

What the inbox does:

- Counts of new, in progress and done, and how many arrived in the last 7 days.
- A list of dry ice pickups coming up, in date order.
- Filters by kind and status, and a search by name, phone, email or words.
- Each request opens with every field, the portfolio photo the visitor picked, and buttons to call, text, email or copy the details.
- Four statuses: new, in progress, done, archived. Nothing is deleted from the page.
- Staff notes that only staff see.
- Export of the current list as a CSV file.
- It checks for new requests every minute while it is open.

### Connect it (about ten minutes, once)

1. Sign in at supabase.com and create a project. The free plan is enough. An existing project also works, because every row carries a site name.
2. Open `setup/supabase-setup.sql`. Change `staff@example.com` to the staff email. Add a line for each extra person.
3. In Supabase open SQL Editor, choose New query, paste the whole file and press Run.
4. Open Authentication, then Users, then Add user. Enter the same staff email and a password, and tick Auto Confirm User. Do this for each person on the list.
5. Open Authentication, then Sign In / Providers, and turn off "Allow new users to sign up". Staff are added by hand, so nobody else needs to register.
6. Open Project Settings, then API. Copy the Project URL and the public key (labelled "anon" or "publishable") into `config.js`, then push. Never use the `service_role` or secret key. It does not belong in a website.
7. Open `/admin`, sign in, send a test request from the site on another device and press Refresh.

### Who can see what

- The public key in `config.js` can only add a new request. It cannot read, change or delete one. Row level security in the setup file enforces this in the database, not in the page.
- Only a signed in user whose email is on the `site_staff` list for this site can read its requests, and can change only the status and the staff notes.
- The staff list itself is visible only in the Supabase dashboard.
- The sign in is kept for the browser tab and ends when the tab closes or Sign out is pressed.
- The forms carry a hidden field that people never see. A request with that field filled in is dropped as a bot. This stops simple bots only. Before a real launch add a rate limit or a captcha.
- A free Supabase project pauses after a stretch with no use. Open the dashboard to wake it.

### Before real customers use it

Requests hold names, phone numbers and email addresses. For a real launch the database should be a Supabase account that Nadeau's owns, each staff member should have their own login, and each new request should also alert the team by email or text.

## Put it on GitHub Pages

1. Create a new public repository, for example `nadeau-ice`.
2. Copy these files into it, keeping the folders, and push to the `main` branch.
3. In the repository, open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. Keep the empty `.nojekyll` file in the root.
5. After a minute or two the site is at `https://<account>.github.io/<repository>/`.

All paths are relative, so the site runs from a project address without changes.

## Launch checklist

- [ ] Owner confirms every fact, price, policy line and caption.
- [ ] Replace the preview photos with the original files, and settle which client logos can be shown.
- [ ] Bring the numbered catalog over so designs can be picked in the quote form.
- [ ] Remove the concept strip, the "About this concept" panel, the before screenshots and the concept line in the footer.
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`.
- [ ] Change the page titles and description to the company's own.
- [ ] Add LocalBusiness structured data with the name, address, phone and dry ice pickup hours.
- [ ] Move the requests database to an account Nadeau's owns, give each staff member a login, and add real file upload, a rate limit and an alert on each new request.
- [ ] Decide whether dry ice reservations are taken online.
- [ ] Add shop hours, delivery area and lead time once the owner confirms them.
- [ ] Point nadeauice.com at the new host and redirect the old addresses (`/gallery`, `/catalog`, `/dryice`, `/faq`, `/trays`, `/quote`).
- [ ] Test on an iPhone and an Android phone: call, quote with a photo attached, dry ice reservation, directions.
