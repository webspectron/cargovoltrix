# Cargo Veltrix — Content Deck (all site copy)

> **Context:** The Cargo Veltrix platform is **already built and working**: public website, tracking engine, Express/SQLite API,
> admin console, documents and quotes. Claude is acting as a **senior professional developer** who maintains and improves this
> existing codebase. Nothing here is built from scratch; every task modifies the working system
> in place and must leave it working. See `CLAUDE.md §0`.

**Approach:** the pages, sections and components already exist. Swap this copy into the existing markup, keeping the current layout and structure unless a doc says otherwise.

This is the **only** source of marketing and UI copy. Claude Code must use this text verbatim (small edits to fit
the layout are fine) and must not invent new claims.

**Placeholders.** Anything in `{{DOUBLE_BRACES}}` comes from `src/config/brand.ts` or needs the owner's input. Never
ship a page with a visible `{{…}}`. Hide the element if the value is missing.

| Placeholder | Value |
|---|---|
| `{{COMPANY}}` | Cargo Veltrix |
| `{{LEGAL_NAME}}` | Cargo Veltrix |
| `{{EMAIL}}` | info@cargoveltrix.com |
| `{{DOMAIN}}` | cargoveltrix.com |
| `{{PHONE}}` | TBD (owner) |
| `{{WHATSAPP}}` | TBD (owner) |
| `{{HQ_ADDRESS}}` | TBD (owner) |
| `{{YEAR_FOUNDED}}` | TBD (owner). If unknown, remove the "years" stat |
| `{{JURISDICTION}}` | TBD (the country where the Ltd is registered) |

Spelling: International/British English (see BRAND_GUIDE §3).

---

## 1. Global: metadata, header, footer

### 1.1 `index.html` and per-page meta
- **Default title:** `Cargo Veltrix | Global Logistics Solutions by Sea, Air & Road`
- **Default description:** `Cargo Veltrix ships parcels, freight, vehicles and valuables worldwide by sea, air and road, with live tracking and signed delivery.`
- **OG title:** `Cargo Veltrix`
- **OG description:** same as the default description. **OG image:** `/brand/og-image.jpg`

| Page | `<title>` | Meta description |
|---|---|---|
| Home | Cargo Veltrix \| Worldwide Express, Freight & Secure Cargo | (default) |
| Track | Track My Cargo \| Cargo Veltrix | Enter your 8-character Cargo Veltrix tracking ID to see live milestones, location and delivery status. |
| Services | Logistics Services \| Cargo Veltrix | Priority express, scheduled air, ocean and road freight, vehicle shipping and secure high-value transport, worldwide. |
| Quote | Price My Shipment \| Cargo Veltrix | Tell us what you're moving and where. A logistics coordinator will send your rate. |
| Ship | Book a Shipment \| Cargo Veltrix | Book a pickup, build a multi-piece shipment and get your tracking ID in minutes. |
| About | About Us \| Cargo Veltrix | Who we are, how we work and why shippers around the world trust Cargo Veltrix with cargo that matters. |
| Locations | Global Network \| Cargo Veltrix | The gateways and trade lanes that connect Cargo Veltrix shipments across Europe, the Middle East, Asia, the Americas and Oceania. |
| Help | Help Centre \| Cargo Veltrix | Answers on tracking, booking, customs, documents and deliveries. |
| Contact | Contact Us \| Cargo Veltrix | Talk to a Cargo Veltrix coordinator, any time zone, any day. |
| Legal | Policies \| Cargo Veltrix | Privacy, terms of service, shipping terms, insurance and accessibility. |

### 1.1a Off the map (404) (added 2026-10-12, **owner to confirm**)
Shown for any address the site doesn't have (the server answers with status 404).
- **`<title>`:** `Page Not Found | Cargo Veltrix` · **Meta description:** (default), page is `noindex`
- **Eyebrow:** `Error 404`
- **H1:** `Off the map`
- **Sub:** `This route leads nowhere. Check the address, or pick up the trail from one of these links.`
- **Buttons:** `Back to Home` (primary) · `Track My Cargo` (secondary)
- **Help line:** `Need help?` → `Contact us`

### 1.2 Header
- Nav: **Track** · **Ship** · **Services** · **Network** (→ Locations) · **About** · **Reviews** (§14, added 2026-12-13) · **Help** · **Contact**
- Primary button: **Get My Rate**
- Utility bar (desktop only): `24/7 Global Support · {{EMAIL}}` and, if set, `{{PHONE}}`
- Mobile drawer footer: `Need help? {{EMAIL}}`

### 1.3 Footer
**Brand block:** Cargo Veltrix logo (white) + `Cargo Veltrix`
`Global logistics by sea, sky and road: express, freight, vehicles and high-security cargo, followed on one tracking ID.`

**Trust strip (4 items, replaces "Nationwide Coverage" and friends):**
1. **Worldwide Coverage.** Sea, sky and road, joined up.
2. **Live Milestones.** Scans stamped with local time.
3. **Piece-Level Labels.** One barcode for every box.
4. **Signed Delivery.** A signature closes every job.

**Columns**
- *Services:* Priority Express · Freight & Linehaul · Vehicle Shipping · Secure Vault · Get My Rate
- *Company:* About Cargo Veltrix · Global Network · Customer Reviews (§14) · Contact · Careers (hide until live)
- *Support:* Track My Cargo · Help Centre · Book a Shipment · Report an Issue
- *Legal:* Privacy Policy · Terms of Service · Shipping Terms · Cookie Policy · Accessibility

**Bottom line:** `© {year} Cargo Veltrix. All rights reserved.` · `{{HQ_ADDRESS}}` (hidden if empty)
**Social:** only show icons that have a real URL.

---

## 2. Home page (13 sections, same order as the current build)

### 2.1 Hero
- **Badge:** `GLOBAL LOGISTICS SOLUTIONS`
- **H1:** `Fast • Safe •` **`Reliable`** (the second line takes the accent highlight)
- **Hero image:** `images/free-stock/hero-home.jpg` (`hero-home`) at every width; on phones and tablets it is a 16:10 banner above the text
- **Sub:** `Parcels, freight, vehicles and valuables carried between continents, followed on a single tracking ID until someone signs for them.`
- **Buttons:** `Price My Shipment` (primary) · `Track My Cargo` (ghost)
- **Slider (owner request 2026-12-27):** the badge, H1 and sub above are slide 1. The buttons and guarantee panel stay while slides change.
  - Slide 2 (`services-hero`): `SEA · SKY · ROAD` · `Ships, planes and trucks,` **`planned as one.`** · `We line up sea, air and road legs under a single booking, whether you share the space or take all of it.`
  - Slide 3 (`track-hero`): `SHIPMENT VISIBILITY` · `Visibility at every` **`checkpoint.`** · `Scans, departures and customs releases land on your tracking page as they happen, so you never have to ask around.`
- **Inline track field (if present):** placeholder `Enter tracking ID, e.g. CV7K2M9P`, button `Track`
- **Guarantee panel.** Title `OUR SERVICE PROMISE` (remove the "CERTIFIED" badge unless a real certification exists)
  1. **Agreed Delivery Windows.** You get a committed pickup and delivery window, and we tell you the moment anything changes.
  2. **Unbroken Chain of Custody.** Every hand-off is scanned, every high-value item is sealed, and every delivery is signed.
  3. **A Team That Answers.** Someone who knows your consignment replies, day or night.
- **Hotline line:** `Priority line: {{PHONE}}` (hidden if empty; fall back to `{{EMAIL}}`)

### 2.2 Why shippers choose Cargo Veltrix (3 floating cards)
- **Eyebrow:** `WHY Cargo Veltrix`
- **H2:** `Why shippers around the world choose Cargo Veltrix`
- **Intro:** `Distance is the easy part. Keeping every consignment visible and on course is where we put our effort.`
1. **Urgent Means Now.** Book in minutes and we collect, clear and deliver your urgent parcel inside the window we agreed with you.
2. **Freight With a Timetable.** We line up sea, air and road legs under a single booking, whether you share the space or take all of it.
3. **Nothing Out of Sight.** Scans, departures and customs releases land on your tracking page as they happen, so you never have to ask around.

### 2.3 How it works (4 steps; the connecting line animates, see MOTION §4)
- **Eyebrow:** `HOW IT WORKS`
- **H2:** `How Cargo Veltrix moves your shipment`
- **Intro:** `Four checkpoints on one route, each one recorded under your tracking ID.`
1. **Book & Label.** Book online or with our team and receive an 8-character Cargo Veltrix tracking ID plus a barcode label for each piece.
2. **Collect & Verify.** Your cargo is collected, weighed and scanned at the first gateway while we assemble the export paperwork.
3. **Move Across Borders.** Sea, air or road, whichever suits the deadline and the budget, with every transfer and customs step logged.
4. **Deliver & Sign.** The last mile ends with a signature, and the digital proof of delivery reaches you straight away.
- **CTA strip under the steps** (reuses §3.6, owner approved 2026-09-28): `Put your cargo in motion with Cargo Veltrix? Ask for a rate, or talk your route through with our team.` · Buttons `Get My Rate` · `Contact Us`

### 2.4 About strip
- **Eyebrow:** `ABOUT Cargo Veltrix`
- **H2:** `A world of routes, run like one well-planned journey.`
- **Body:** `Cargo Veltrix was built for shippers who are tired of losing sight of their cargo the moment it leaves the building. We bring express, freight and secure transport under one roof, so one team owns your shipment from pickup to proof of delivery, wherever in the world it's going.`
- **Stat tiles (always three):** **24/7** "Global operations desk" · **1** "Tracking ID from start to finish" · **5** "Continents served" (from §2.7). When `{{YEAR_FOUNDED}}` is confirmed, "Years moving cargo" replaces "Continents served".
- **Photo caption** (reuses §2.1, owner approved 2026-09-28): **A Team That Answers** · `One contact stays with your cargo`
- **Link:** `More about Cargo Veltrix →`

### 2.5 Services (4 image cards)
- **Eyebrow:** `OUR SERVICES`
- **H2:** `Four ways we carry your cargo`
1. **Veltrix Express.** Urgent parcels and papers go straight to the quickest route, door to door, with customs cleared ahead of arrival where the lane allows. → `See Express`
2. **Global Freight Forwarding.** Full or shared containers, air cargo and trucking on set departure days, so repeat volumes arrive when you planned for them. → `See Freight`
3. **Vehicle Logistics.** From a single motorcycle to a whole fleet, shipped by RoRo, container or covered transporter with the export paperwork done for you. → `See Vehicle Logistics`
4. **High-Security Cargo.** Numbered seals and named hand-offs protect valuables, confidential files, medicines and premium electronics from door to door. → `See High-Security`

### 2.6 Industries (4 tabs with image showcase)
- **Eyebrow:** `INDUSTRIES`
- **H2:** `Know-how for the goods you ship`
1. **Automotive & Vehicles.** Keep assembly lines fed and showrooms stocked, from a single component to finished cars. *Bullets:* Line-side parts express · Vehicle export & import documentation · Enclosed and container shipping.
2. **Healthcare & Life Sciences.** Traceable, carefully handled movement for devices, medicines and laboratory samples. *Bullets:* Temperature-sensitive handling (on request) · Sealed chain of custody · Priority customs lodgement.
3. **E-Commerce & Retail.** International orders, restocking runs and returns for online sellers and retailers. *Bullets:* Multi-piece shipments under one ID · Scheduled consolidations · Simple returns with linked tracking.
4. **Technology & Electronics.** Servers, boards and devices carried under tight security, with insurance available when you ask. *Bullets:* Secure vault option · Anti-static, protected packing guidance · Signature-only release.
- **Button on every tab** (owner approved 2026-09-28): `Price My Shipment`

### 2.7 Global network map (replaces "Active U.S. Trade Gateways")
- **Eyebrow:** `GLOBAL NETWORK`
- **H2:** `Gateways on the routes that matter`
- **Intro:** `Choose a gateway to see its modes, local time and direct lanes across Europe, the Middle East, Asia, the Americas and Oceania.`
- **Side stats** (replace the invented numbers): **5** "Continents served" · **Air · Ocean · Road** "Modes connected" · **24/7** "Operations desk". Only show gateway/country counts once confirmed.
- **Legend:** `Gateway` · `Trade lane` · `Live shipment` (demo)
- **CTA:** `View our network →`

### 2.8 Trust matrix (8 tiles)
- **Eyebrow:** `CARGO CARE`
- **H2:** `How we look after your goods`
1. **Integrity Guarantee.** Pieces are counted and sealed at pickup, then checked and signed for at delivery.
2. **Committed Schedules.** We agree the window up front and tell you early if it shifts.
3. **Vetted Handlers.** Drivers, agents and handlers are screened before they touch your cargo.
4. **Privacy by Design.** Names and addresses are hidden on the public tracking page.
5. **Compliance First.** Customs, export and hazardous-goods regulations are followed on every route. *(Replace "Certified Quality Standards" unless Cargo Veltrix holds a named certification; if it does, name it.)*
6. **Digital Documents.** Download waybills, invoices and delivery proof whenever you need them.
7. **Piece-Level Barcodes.** Each carton gets its own label, all tied to one tracking ID.
8. **24/7 Support.** Reach a person at any hour, from any time zone.

### 2.9 Barcode spotlight
- **Eyebrow:** `SCAN BY SCAN`
- **H2:** `The label is the thread through the whole journey.`
- **Body:** `Every Cargo Veltrix piece carries a high-density Code 128 barcode linked to your tracking ID. Each scan, at collection, at the gateway, through customs and at the door, updates your tracking page instantly.`
- **Replace the invented metrics** with capability tiles: **8-character** "Tracking ID" · **Every piece** "Individually scanned" · **Live** "Milestone updates"
- **Demo label header:** `CARGO VELTRIX` with the Cargo Veltrix mark (`/brand/mark.png`) on the right
- **Demo label fields:** `ORIGIN: LOS (LAGOS)` · `DESTINATION: LHR (LONDON)` · `WEIGHT: 20.4 KG` · `SERVICE: PRIORITY EXPRESS` · barcode value `CV7K2M9P` · caption `TRACKING ID: CV7K2M9P`

### 2.10 Testimonials → "Our commitments" (until real testimonials exist)
The current testimonials are invented people and companies, so they must not ship. **Option A (default):** replace the carousel with:
- **Eyebrow:** `OUR PROMISES`
- **H2:** `Three things we will always do`
1. **"Your cargo stays in view."** Every shipment gets live milestones.
2. **"Your questions get a human."** Someone who knows the consignment, in any time zone.
3. **"Changes reach you early."** When plans shift, we call before you need to.

**Option B:** real testimonials. For each one, collect the quote, name, role, company and written permission, and add them to this file first.

### 2.11 Partners strip → "Modes we connect"
Remove the invented client logos. Replace with an icon row: **Air Freight · Ocean Freight · Road Freight · Express Courier · Customs Brokerage · Secure Transport**. Add real partner logos only with written permission.

### 2.12 Callback banner
- **H3:** `Time-critical pickup or unusual cargo?`
- **Body:** `Leave a number and our team calls you back, usually within 30 minutes in business hours.` *("30 minutes" confirmed by the owner 2026-09-28.)*
- **Background:** `callback-banner` (3:1 crop of `images/free-stock/callback-banner.jpg`) under the dark overlay
- **Fields:** Name · Phone (with country code) · Preferred time
- **Button:** `Call Me Back`
- **Success:** **Request received!** `A coordinator will call you shortly. Your reference is CV-TKT-######.`

### 2.13 FAQ (home, 5 items)
- **Eyebrow / H2** (owner approved 2026-09-28): `GOOD TO KNOW` · `Questions we hear often`
1. **Can I track without signing up?** No. Enter your 8-character tracking ID (for example CV7K2M9P) on the Track page to see the status and milestones immediately. Personal details stay hidden.
2. **Where does the live position come from?** Each hand-off is scanned, from pickup through customs to delivery. Between those scans the map shows an estimated position along the route.
3. **What if my shipment has several boxes?** Yes. They travel under one tracking ID, and every box has its own label (for example CV7K2M9P-01, -02), so you can follow each one.
4. **Who deals with customs?** We do. We build the export and import documents with you and handle clearance, billing duties and taxes the way you agreed at booking.
5. **Can I download my paperwork?** Yes. Waybill, invoice and signed delivery proof are all on your tracking page.

---

## 3. Services page

- **Hero eyebrow:** `OUR SERVICES` · **H1:** `Ships, planes and trucks, planned as one.`
- **Sub:** `Pick how fast, how secure and by which mode. We take care of routing, paperwork and transfers.`
- **Tier selector heading:** `Select a service for the details`
- **Hero stat pills** (reuse approved stats from §2.7/§2.9): **5** "Continents served" · **Air · Ocean · Road** "Modes connected" · **8-character** "Tracking ID" · **24/7** "Operations desk"
- **Hero image:** `services-hero` (12:5 crop of `images/free-stock/services-hero.jpg`)
- **Section eyebrows** (labels added 2026-09-28, owner to confirm): `SERVICE TIERS` · `COMPARE` · `INDUSTRIES` · `ADD-ONS` · `HOW IT WORKS`
- **Tier panel labels:** `Highlights` · `Service specifications` · buttons `Price My Shipment` · `Track My Cargo`

### 3.1 Service tiers (specs marked [confirm] need the owner's sign-off)

**Veltrix Express**
- *Summary:* The quickest way we move urgent parcels and papers, to addresses around the world.
- *Highlights:* Same-day collection when booked before the cut-off · Fastest available air routing · Customs pre-alert and pre-clearance where possible · Signature on delivery
- *Specs:* Weight: up to 70 kg per piece [confirm] · Dimensions: up to 120 × 80 × 80 cm [confirm] · Tracking: every scan, live · Signature: always · Cover: standard liability, with extended cover on request · Ideal for: contracts, samples, spare parts, urgent e-commerce orders

**Global Freight Forwarding**
- *Summary:* Air, sea and road capacity on set departure days, planned around volumes that repeat.
- *Highlights:* Air freight consolidations · Ocean FCL and LCL · Cross-border road linehaul · Palletised and oversized cargo
- *Specs:* Weight: from 70 kg to full container/truckload · Dimensions: pallet, container or project cargo · Tracking: milestone updates at every gateway · Signature: at delivery · Cover: standard liability, with cargo insurance on request · Ideal for: stock replenishment, manufacturing inputs, distributor supply

**Vehicle Logistics**
- *Summary:* Cars, bikes and fleets moved at home or across oceans.
- *Highlights:* Container or RoRo shipping · Enclosed carrier option · Export/import documentation · Condition report with photos at collection and delivery
- *Specs:* Vehicles: cars, SUVs, motorcycles, light commercial [confirm] · Tracking: milestone updates plus vessel/carrier status · Signature: condition report sign-off · Cover: marine insurance on request · Ideal for: dealers, exporters, relocations, fleet moves

**High-Security Cargo**
- *Summary:* Sealed carriage and tightly controlled hand-offs for cargo you cannot afford to lose.
- *Highlights:* Tamper-evident sealed pouches and cases · Restricted, named hand-offs · Photo and seal-number verification at each stage · ID-checked release
- *Specs:* Weight: up to 30 kg per piece [confirm] · Tracking: every hand-off, with the seal number · Signature: ID-verified, named recipient only · Cover: declared-value cover on request · Ideal for: legal and financial documents, jewellery, pharmaceuticals, prototypes

### 3.2 Comparison table
- **H2:** `Side-by-side comparison`
- Rows: Transit speed · Modes · Max weight · Tracking detail · Signature · Best for (use the values from 3.1)
- Values (Transit speed and Modes are derived from the §3.1 wording, **[confirm]**):

| Service | Transit speed | Modes | Max weight | Tracking detail | Signature | Best for |
|---|---|---|---|---|---|---|
| Veltrix Express | Fastest available routing [confirm] | Air, door to door [confirm] | 70 kg per piece [confirm] | Every scan, live | Always | Contracts, samples, spare parts, urgent e-commerce orders |
| Global Freight Forwarding | Fixed departures, predictable transit [confirm] | Air · Ocean · Road | Full container/truckload | Milestone updates at every gateway | At delivery | Stock replenishment, manufacturing inputs, distributor supply |
| Vehicle Logistics | Scheduled vessel or carrier departures [confirm] | Container · RoRo · Enclosed carrier | Cars, SUVs, motorcycles, light commercial [confirm] | Milestones plus vessel/carrier status | Condition report sign-off | Dealers, exporters, relocations, fleet moves |
| High-Security Cargo | Door to door, restricted hand-offs [confirm] | Sealed, door to door [confirm] | 30 kg per piece [confirm] | Every hand-off, with the seal number | ID-verified, named recipient only | Legal and financial documents, jewellery, pharmaceuticals, prototypes |

### 3.3 Industries (4)
- **H2:** `Experience with your kind of goods`
- **Healthcare & Life Sciences:** Controlled hand-offs, priority customs lodgement and temperature-sensitive handling on request.
- **Technology & Electronics:** Secure vault options, protected packing guidance and signature-only release.
- **Automotive & Fleet:** Parts express to keep lines moving, plus complete vehicle shipping.
- **Commercial & Retail Distribution:** Scheduled consolidations, cross-border e-commerce and linked returns.
- *Bullets per tab:* reuse the §2.6 bullets (Healthcare, Technology, Automotive; Commercial & Retail uses the E-Commerce bullets). Images: the matching `industry-*` photos. Button: `Price My Shipment`.

### 3.4 Add-ons
- **H2:** `Add-ons for particular cargo`
1. **Signature Confirmation.** Delivery is released only against a named signature.
2. **Weekend Delivery.** Saturday delivery on selected lanes. *(Replaces "Saturday Priority Delivery"; confirm the lanes.)*
3. **Hold for Collection.** Keep your shipment at the destination gateway for the recipient to collect.
4. **Enclosed Vehicle Care.** Soft-tie securing and enclosed transport for high-value vehicles.

### 3.5 Process strip
- **H3:** `The journey of a shipment with Cargo Veltrix`
- Digital Booking & Labels → Gateway Scan → Linehaul & Border Crossing → Signed Proof of Delivery
- *Intro and step text:* reuse §2.3 (intro `Four checkpoints on one route, each one recorded under your tracking ID.` and the four step bodies, in order).

### 3.6 CTA (also used on About)
- **H2:** `Put your cargo in motion with Cargo Veltrix?`
- **Body:** `Ask for a rate, or talk your route through with our team.`
- **Buttons:** `Get My Rate` · `Contact Us`

---

## 4. About page

- **Hero eyebrow:** `ABOUT Cargo Veltrix` · **H1:** `Cargo moves. So should the answers.`
- **Sub:** `Cargo Veltrix connects businesses and people to the world with express, freight and secure transport, and with the one thing logistics often forgets: accountability.`

- **Hero image:** `about-hero` (12:5 crop of `images/free-stock/about-hero.jpg`). The credentials row shows only the admin "regulatory line" when it is set.

**Stat cards** (reuse approved stats; no invented figures): **24/7** "Global operations desk" · `Someone is awake wherever your cargo is.` — **1** "Tracking ID from start to finish" · `The same team from pickup to signature.` — **5** "Continents served" · `Gateways across Europe, the Middle East, Asia, the Americas and Oceania.` — **Air · Ocean · Road** "Modes connected" · `Sea, sky and road, joined up.`

**Our approach (5 points)** (shown under the story text, eyebrow `OUR PURPOSE`; photo `about-story` with the caption **24/7 Global operations desk** · `Someone is awake wherever your cargo is.`)
1. **Milestone Visibility.** You see each scan as it is recorded.
2. **Direct Routing.** We plan routes with as few transfers as we can.
3. **Secure Custody.** Valuables are sealed, scanned and released only to a named person.
4. **Proactive Support.** If the plan changes, you hear it from us.
5. **Round-the-Clock Operations.** Someone is awake wherever your cargo is.

**Four teams, one network:** the four services with their one-line summaries from §3.1. Eyebrow `SPECIALISMS` · H2 `Four teams, one network`; each card lists the first three §3.1 highlights.

**Our story.** **H2:** `How Cargo Veltrix came to be`
`Cargo Veltrix exists for the moment cargo crosses a border and the answers usually stop. We think updates should arrive on time and somebody should own every problem. We built Cargo Veltrix to work that way: express, freight and secure transport in one network, one tracking ID, and one team answerable for the whole journey.`
*(The owner should add real milestones, e.g. year founded, first lanes, first office. Don't invent a timeline.)*

**Timeline cards** (only if the owner provides real dates; otherwise show them as capabilities without years):
- **Express Courier Lines:** where we began, with urgent door-to-door delivery.
- **Cross-Border Freight:** scheduled air, ocean and road departures.
- **Piece-Level Tracking:** every carton barcoded and scanned.
- **Global Gateway Network:** partner gateways across five continents.
- *Section header while undated* (added 2026-09-28, owner to confirm): eyebrow `WHAT WE RUN` · H2 `One operation for express, freight and secure cargo` (from §2.4). Year badges appear per card only once real dates are supplied.

**Compliance block.** **H3:** `Safety and compliance on every route`
`Each route we run follows its export, import, security and hazardous-goods rules, using screened carriers and agents. Compliance documents are available on request.` *(Name specific licences only if Cargo Veltrix holds them.)*
Eyebrow `SAFETY & COMPLIANCE`. Badge tiles reuse §2.8: **Compliance First** · **Vetted Handlers** · **Privacy by Design** · **Digital Documents** (plus the admin regulatory line when set). Background: `callback-banner` photo under the dark overlay.

**CTA:** as §3.6.

---

## 5. Locations / Network page

- **Hero eyebrow:** `GLOBAL NETWORK` · **H1:** `Wherever you send it, we have a route there.`
- **Sub:** `Gateway directory connect major markets, giving your cargo a familiar path between them.`
- **Map heading:** `Hubs and the lanes between them`
- **List heading:** `Gateway directory`
- **Card fields:** Gateway name · City, Country · Modes (Air / Ocean / Road) · Local time (live) · `Contact this gateway` (→ Contact with the gateway pre-filled)
- **Note under list:** `City not listed? Deliveries reach well past our gateways, so ask about your route.`
- **Gateway list:** see §9.

---

## 6. Track, Track Result, loading, support

### 6.1 Track page
- **H1:** `Where is your cargo?`
- **Sub:** `Enter your 8-character Cargo Veltrix tracking ID for its latest position and milestones.`
- **Input placeholder:** `e.g. CV7K2M9P` · **Button:** `Track`
- **Validation:** `Tracking IDs start with SC and are 8 characters long, e.g. CV7K2M9P.`
- **Not found:** `We couldn't find a shipment with ID {id}. Check the characters and try again, or contact us and we'll look it up for you.`
- **"Finding your tracking ID" (3 cards):**
  1. **Booking confirmation.** It's in the email or SMS we sent when your shipment was booked.
  2. **Waybill / label.** Printed at the top of your waybill and on every piece label.
  3. **Your coordinator.** Any Cargo Veltrix coordinator can find it from your name, reference or phone number.
- **Multi-track (if kept):** **Track several shipments** · `Enter up to 10 tracking IDs, one per line.`
- **Help banner:** **Shipment already moving and need help?** `The operations desk is open 24/7.` → `Contact Support`

### 6.2 Loading screen
Rotating lines: `Locating your shipment…` · `Checking the latest scans…` · `Plotting the route…`

### 6.3 Track Result: labels
- Status names: **Booked** · **Collected** · **At origin gateway** · **Departed** · **In transit** · **Arrived at destination gateway** · **Customs clearance** · **Out for delivery** · **Delivered** · **On hold** · **Delayed** · **Returning to sender**
- Panels: **Shipment summary** · **Route** · **Journey timeline** · **Pieces** · **Documents** · **Need help?**
- Mode labels on legs: `By air` · `By sea` · `By road`
- Public facility for admin actions: `Cargo Veltrix Operations Centre`
- ETA line: `Estimated delivery: {date}, {window} ({local time zone})`
- Delivered line: `Delivered {date} at {time}. Signed by {masked name}.`

### 6.9 Track Result: delivery card and stage timeline (added 2026-12-27, **owner to confirm**)
Replaces the hero banner, summary card and help banner. Layout follows the owner's reference screenshot.
- Card headings: `Expected delivery by` · `Revised delivery` (on hold or delayed) · `Delivered on`; a cancelled or returning shipment shows its status name
- Under the date: `Delivery times are in {local time zone}.` · no date on file: `To be confirmed` (also used in the admin shipment lists; online bookings and converted quotes start with no date)
- Status line: `{company} status: {status}. Latest scan: {scan}, {place}, {date} at {time}.` · no scans: `{company} status: {status}. No scans recorded yet.`
- Delivered line: `Your shipment was delivered in {city}. Signed by {masked name}.`
- Card footer: `Tracking number` · `Need help with this shipment?` · `Contact Support`
- Timeline stages: **Booked** (only before collection) · **Accepted** · **In transit** · **Preparing for delivery** · **Out for delivery** · **Delivered**
- Admin Edit Shipment fields: `Estimated Delivery Date` · `Delivery Time (optional)`
- Under the current stage: its latest scan only
- History table: **Item tracking history** · columns `Date` · `Time` · `Location` · `Tracking event` · each scan's customer message shows under its event · `Times are local to each location.` · `Show more` / `Show less` (4 rows first) · `No scans recorded yet.`
- Card link: `WhatsApp` (shown when a number is set)
- Collapsible panels: **Shipment details** · **Sender and recipient** · **Route** · **Package images**

### 6.4 Support modal
- **H3:** `How can we help with this shipment?`
- Fields: Tracking ID (pre-filled) · Issue type (Delay · Address change · Damage · Customs question · Other) · Message · Email
- **Success:** `Ticket CV-TKT-###### opened for {tracking ID}. We'll reply to {email} shortly.`
- Also a **Name** field (the Messages inbox needs a name to reply to; owner approved 2026-09-29). Submit button: `Open ticket`.

### 6.5 Interface labels (owner approved 2026-09-29)
- Track page tabs: `One ID` · `Track several shipments` · recent searches: `Recently tracked`
- Several-shipments results: `Open tracking` (button) · `Last seen` · `{n} of {m} found`
- Track Result: `Back to tracking` · `Last scan` · `Show scan history` / `Hide scan history`
- Admin quick action (records a scan at a hub; shown publicly as In transit): `Hub scan`
- Older status codes are shown as: Exception → On hold · Delivery attempted → Delayed · At facility (intermediate hub) → In transit · Created / Awaiting pickup → Booked · Cancelled → `Cancelled`

### 6.6 Track Result: package images (added 2026-10-10 with update B.5, **owner to confirm**)
- **Heading:** `Package images`
- **Intro:** `Photos our team has added for this shipment.`
- **Empty state:** `No photos have been added for this shipment yet.` (Not shown by default: the section is hidden when there are no photos.)
- **Each photo:** the caption the admin wrote, shown under the photo and used as its alt text. Older photos saved without a caption: `Shipment photo {n}`.
- **Full-screen viewer:** `Photo {n} of {total}` · buttons `Previous photo` · `Next photo` · `Close` · open-button label `Open photo: {caption}`

### 6.7 Payment methods: names, field labels, buttons, warnings (added 2026-10-10 with update C.1, **owner to confirm**)
Source of truth in code: `src/shared/paymentMethods.ts`. The admin can override a method's display name per account.
The rest of the payment section (heading, status labels, proof form) is in §6.8.

| Method name | Fields shown to the customer (each with a Copy button) | Button / extra |
|---|---|---|
| `PayPal` | `PayPal email` · `Account name` | `Open PayPal` (when a PayPal.Me link is set) + QR |
| `Bitcoin (BTC)` | `Network` · `Wallet address` | QR + network warning |
| `USDT (Tether)` | `Network` · `Wallet address` | QR + network warning |
| `Ethereum (ETH)` | `Network` · `Wallet address` | QR + network warning |
| `Zelle` | `Zelle email` · `Zelle phone (US)` · `Recipient name` | |
| `Cash App` | `$Cashtag` · `Name` | `Open Cash App` |
| `Venmo` | `Venmo username` · `Name` | `Open Venmo` |
| `Apple Pay / Apple Cash` | `Phone` · `Email` · `Name` | |
| `Google Pay` | `Phone` · `Email` · `Name` | |
| `US bank transfer (ACH / wire)` | `Account name` · `Bank` · `Routing number` · `Account number` · `Account type` · `Bank address` | |
| `UK bank transfer (Faster Payments)` | `Account name` · `Bank` · `Sort code` · `Account number` | |
| `International wire (SWIFT / IBAN)` | `Beneficiary` · `Bank` · `IBAN` · `Account number` · `SWIFT/BIC` · `Bank address` · `Bank country` | |
| `Wise` | `Wise email` · `Wisetag` · `Name` | |
| `Revolut` | `Revtag` · `Phone` · `Name` | |
| `Card payment link` | (none) | `Pay by card` + QR |
| `Western Union` | `Receiver full name` · `Country` · `City` | note below |
| `MoneyGram` | `Receiver full name` · `Country` · `City` | note below |

- **Crypto network warning:** `Send only {coin} on the {network} network. Funds sent on another network can be lost.`
- **Western Union note:** `After sending, enter the MTCN (money transfer control number) as your payment reference.`
- **MoneyGram note:** `After sending, enter the MoneyGram reference number as your payment reference.`
- Optional fields the admin leaves empty are not shown.
- **Copy buttons:** `Copy` → `Copied` (2 seconds) · screen-reader announcement `{field} copied` · if the browser blocks copying: `Could not copy. Select the {field} and copy it manually.`
- The admin's own **instructions** for an account appear at the bottom of its card, as written.

### 6.8 Track Result: payment section (added 2026-10-10 with update E.1, **owner to confirm**)
Shown only when the shipment has a payment request. Hidden completely when the request is cancelled.

**Summary**
- **Heading:** `Payment`
- **Intro (awaiting payment):** `A payment is due for this shipment. Pay using any one of the accounts below, then send us your proof of payment.`
- **Labels:** `Amount due` · `For` (the charge reason the admin wrote) · `Due by` (date, only when set) · `Note from our team` (the customer note, only when set)
- **Status badges:** `Awaiting payment` · `Proof under review` · `Paid` · `Cancelled`

**Payment accounts**
- **Tab (update I.2, closed by default):** title `How to pay` · sub `Choose one of {n} payment options` (one account: `1 payment option`). Opening it shows the sub-line and the accounts below.
- **Heading:** `How to pay`
- **Sub:** `Choose one account. You only need to pay once.`
- **Mobile accordion:** each method name is a button; screen-reader state `Show details` / `Hide details`. One open at a time.
- **QR code:** button `Show QR code` / `Hide QR code` · image alt `QR code for {method}` · caption `Scan with your wallet or camera app.`
- **Copy toast (visible, 2 seconds):** `{field} copied` (same text as the screen-reader announcement in §6.7)

**Paid**
- **Heading line:** `Payment received`
- **Text:** `Thank you. We received your payment on {date}.` · without a date: `Thank you. We have received your payment.`
- Accounts are collapsed: `Show payment accounts` / `Hide payment accounts` (same tab design as above, update I.2)

**Proof of payment (update F.3, F.4)**
- **Tab (update I.3, closed by default):** title `Send proof of payment` · sub `Already paid? Upload your receipt so we can confirm it.` Opening it shows the form.
- **Heading:** `Send proof of payment`
- **Intro:** `After paying, upload a screenshot or photo of the receipt so our team can confirm it.`
- **Fields:** `Account you paid to` (placeholder `Choose an account`) · `Your name` (hint `The name the payment was sent from`) · `Amount sent` · `Payment reference (optional)` (hint `Transaction ID, MTCN or reference number`) · `Screenshot of the payment` (hint `JPG, PNG, WebP or HEIC. Only our team can see it.`)
- **Buttons:** `Choose image` · `Change image` · `Remove image` · `Send proof` · while sending `Sending…`
- **Field errors:** `Choose the account you paid to.` · `Enter the name the payment was sent from.` · `Enter the amount you sent.` · `Add a screenshot of the payment.` · `This file isn't an image. Upload a JPG, PNG, WebP or HEIC.` · `This image could not be read. Try another file or take a new screenshot.`
- **Success:** `Thank you. Your proof of payment was sent. We'll check it and update this page.`
- **Under review:** `Proof under review` · `We received your proof on {date} at {time}. Our team will check it and update this page.`
- **Rejected:** `Proof not accepted: {reason}` · `Please check the details and send a new proof below.`
- **Tracking event when the admin approves a proof** (update F.6, optional, on by default): title `Payment confirmed` · description `Payment received for: {charge reason}.` · facility `{{COMPANY_SHORT}} Operations Centre` (as in §6.3)
- **Errors:** `We couldn't send your proof. Check your connection and try again.` · too many attempts: `Too many attempts. Please wait a while and try again.` · too many open proofs: `We already have proofs waiting for review for this payment. Our team will check them first.` · status changed: `This payment is no longer waiting for a proof. Refresh the page to see its current status.`

---

## 7. Quote, Ship, Public Quote Result

### 7.1 Quote page
- **H1:** `Price your shipment`
- **Sub:** `Describe the cargo and the route. We confirm a rate, usually the same business day.`
- **Form sections:** Route (from country/city → to country/city) · Cargo (pieces, weight in kg/lb, dimensions, contents, declared value) · Service (Express / Freight / Vehicle / Secure Vault) · Your details
- **Side card:** **A clear price before you commit.** `Each quote lists the service, expected transit time and all known charges. Duties and taxes apply where relevant.`
- **Success H2:** `We have your request`
- **What happens next:** 1. Our team studies your route and cargo. 2. A rate arrives by email with a private quote link. 3. Accept online and we schedule the pickup.

### 7.2 Public Quote Result
- **H1:** `Your Cargo Veltrix quote` · Labels: Quote reference · Valid until · Route · Service · Estimated transit · Charges breakdown · Total
- Footer line: `{{DOMAIN}} · Secure quote link`
- Buttons: `Accept & Book` · `Download PDF` · `Ask a question`

### 7.3 Ship page
- **H1:** `Send your cargo`
- Steps: **1. Sender & collection** · **2. Recipient & delivery** · **3. Pieces** · **4. Service & extras** · **Summary**
- **Success H2:** `You’re booked in`. Body: `Your tracking ID is {ID}. Labels for each piece are ready to print.`
- **Next steps:** Print and attach a label to each piece · Have the shipment ready at the collection time · Track progress any time with your ID
- **What happens after you book:** Booking → Gateway scan → Linehaul & border crossing → Proof of delivery

### 7.4 Interface labels (added 2026-09-29 with 3.6/3.7, **owner to confirm**)
Reused where possible: service names and summaries (§3.1), add-ons (§3.4), stage bodies (§2.3, as on Services §3.5), the §7.1 side card as the quote's terms.
- **Quote form:** sections `1. Route` (`From` / `To`) · `2. Cargo` · `3. Service` · `4. Your details`; fields `Pieces` · `Weight` · `Declared value` · `Dimensions` · `Contents` · `Service` · `Transport mode` · `Special instructions` · `Name` · `Company` · `Email` · `Phone`; submit `Request My Rate` (§8.1 quick link).
- **Quote success:** `Quote reference {ref}` · `What happens next` · buttons `View your quote` · `Request another quote`.
- **Quote Result:** status names `In review` · `Ready` · `Accepted` · `Booked` · `Declined` · `Expired`; while in review: `We have your request` + the §7.1 next steps; charge lines `Transport ({route})` · `Oversize handling` · `Special handling` (only lines the coordinator filled in); after accepting: `Quote accepted` · `We'll book your collection.` (from §7.1 step 3) or `Tracking ID {ID}` once booked; `Copy reference`; side cards `Your details` · `24/7 Operations Desk`. "Download PDF" opens the browser's print dialog (Save as PDF).
- **Ship page:** collection choice `Book a Collection` (§8.1) · `Drop-off at a Cargo Veltrix gateway` · `Collection time`; field labels `Sender name` · `Recipient name` · `Phone` · `Street address` · `Company` · `Delivery instructions` · `Contents`; buttons `Continue` · `Back` · `Add a piece` · `Book shipment` · `Print labels` · `Copy tracking ID` · `Book another shipment`.
- **Ship summary note:** `Your coordinator confirms the rate before collection.`

---

## 8. Help Centre and Contact

### 8.1 Help: hero and quick links
- **H1:** `What do you need help with?` · Search placeholder: `Search for answers, e.g. customs, delivery time, documents`
- Quick links: **Track My Cargo** · **Book a Collection** · **Request My Rate** · **24/7 Operations Desk**
- Empty search: **No matching answers.** `Try different words, or contact us and we'll answer directly.`
- Footer banner: **Didn’t find your answer?** → `Contact Support`

### 8.2 Help: knowledge base (heading `Quick answers`)
**Tracking**
- *Where do I find my tracking ID?* Look at your booking confirmation, the head of your waybill or any piece label: 8 characters beginning with SC (e.g. CV7K2M9P).
- *Why hasn't my tracking updated?* New entries appear when a scan is made. Long sea and air legs can go hours without one, while the estimated position keeps advancing.
- *How do multi-piece shipments work?* The whole consignment uses one tracking ID, and labels are numbered -01, -02 onwards.

**Booking & collection**
- *What's the cut-off for same-day collection?* Cut-off times vary by city and service; we confirm yours when you book. [confirm the standard cut-off]
- *How should I pack my shipment?* Choose a sturdy box, pad each item and tape every seam. Ask about high-security packaging for valuables.
- *Can I change the delivery address?* You can, until it arrives at the destination gateway. Send us your tracking ID.

**Customs & international**
- *Who pays duties and taxes?* You decide at booking whether the sender pays (duties paid) or the recipient does (duties unpaid).
- *What documents do I need?* A commercial invoice in most cases, plus permits or certificates for certain goods. We list what your route requires.
- *What can't I ship?* Each country bans or restricts different goods. Read the Shipping Terms or check with us first.

**Documents & delivery**
- *Where's my proof of delivery?* It appears on your tracking page on delivery, as a downloadable PDF.
- *What if my shipment is damaged?* Tell us within 7 days of delivery, with photos [confirm the period]. We'll open a claim and keep you updated.

### 8.3 Contact page
- **H1:** `Talk to Cargo Veltrix`
- **Sub:** `Ask about a route, a rate or a consignment already on its way. A person will reply.`
- **Channels:** Email `{{EMAIL}}` · Phone `{{PHONE}}` · WhatsApp `{{WHATSAPP}}` · Head office `{{HQ_ADDRESS}}` (hide any that are empty)
- **Form title:** `Write to us`. Fields: Name · Email · Phone (optional) · Topic (Quote · Active shipment · Billing · Partnership · Other) · Tracking ID (optional) · Message
- **Success:** **Your message is in.** `Your reference is CV-TKT-######. We'll reply to {email} as soon as possible.`
- **24/7 card:** **24/7 Operations Desk.** `Quote your tracking ID and we can look into it straight away.` (Say "Average response under 30 minutes" only if confirmed.)
- **FAQ block heading:** `Quick answers` (reuse 3–4 items from §8.2)

### 8.4 Interface labels (added 2026-09-29 with 3.9/3.10, **owner to confirm**)
- **Help:** category filter `All topics ({n})` + the four §8.2 group names; empty-search button `Clear search`; `Call {{PHONE}}` next to `Contact Support` (only when a phone is set).
- **Contact:** Topic placeholder `Choose a topic`; the existing optional **Gateway** field (pre-filled by "Contact this gateway" on Locations) is kept; submit `Send message`; success buttons `Send another message` · `Track My Cargo`. Quick answers shown: where to find the tracking ID, changing the delivery address, duties and taxes, damaged shipments.

---

## 9. Global gateway list (owner to confirm or edit before Phase 2)

Presented as "gateways we serve". Don't describe them as Cargo Veltrix-owned facilities unless they are.

| Code | Gateway | Country | ISO | Lat | Lng | Time zone | Modes |
|---|---|---|---|---|---|---|---|
| LHR | London | United Kingdom | GB | 51.4700 | -0.4543 | Europe/London | Air · Road |
| RTM | Rotterdam | Netherlands | NL | 51.9496 | 4.1453 | Europe/Amsterdam | Ocean · Road |
| FRA | Frankfurt | Germany | DE | 50.0379 | 8.5622 | Europe/Berlin | Air · Road |
| DXB | Dubai | United Arab Emirates | AE | 25.2532 | 55.3657 | Asia/Dubai | Air · Ocean |
| BOM | Mumbai | India | IN | 19.0896 | 72.8656 | Asia/Kolkata | Air · Ocean |
| SIN | Singapore | Singapore | SG | 1.3644 | 103.9915 | Asia/Singapore | Air · Ocean |
| HKG | Hong Kong | Hong Kong SAR | HK | 22.3080 | 113.9185 | Asia/Hong_Kong | Air · Ocean |
| PVG | Shanghai | China | CN | 31.1443 | 121.8083 | Asia/Shanghai | Air · Ocean |
| JFK | New York | United States | US | 40.6413 | -73.7781 | America/New_York | Air · Road |
| IAH | Houston | United States | US | 29.9902 | -95.3368 | America/Chicago | Air · Ocean · Road |
| LAX | Los Angeles | United States | US | 33.9416 | -118.4085 | America/Los_Angeles | Air · Ocean · Road |
| YYZ | Toronto | Canada | CA | 43.6777 | -79.6248 | America/Toronto | Air · Road |
| GRU | São Paulo | Brazil | BR | -23.4356 | -46.4731 | America/Sao_Paulo | Air · Ocean |
| SYD | Sydney | Australia | AU | -33.9399 | 151.1753 | Australia/Sydney | Air · Ocean |
| NRT | Tokyo | Japan | JP | 35.7720 | 140.3929 | Asia/Tokyo | Air · Ocean |
| ICN | Seoul | South Korea | KR | 37.4602 | 126.4407 | Asia/Seoul | Air · Ocean |
| ORD | Chicago | United States | US | 41.9742 | -87.9073 | America/Chicago | Air · Road |
| MIA | Miami | United States | US | 25.7959 | -80.2870 | America/New_York | Air · Ocean · Road |

**Hero-globe trade lanes (arcs):** LHR–JFK, DXB–SIN, SIN–SYD, PVG–RTM, HKG–LAX, FRA–DXB, GRU–JFK, IAH–RTM, YYZ–LHR, BOM–DXB, NRT–LAX, ICN–FRA, ORD–LHR, ORD–PVG, MIA–GRU.

---

## 10. Admin console strings
- Login: white logo above the card · **Cargo Veltrix Operations Console** · `Sign in to manage shipments, tracking and documents.` · Button `Sign in` · Error `Incorrect password. Please try again.`
- *Added 2026-10-12 (owner request):* Settings → Company & Carrier Identity shows a read-only field `Admin console address` with `{{ADMIN_URL}}` and the hint `Bookmark this address. It isn't linked from the public site.`
- Sidebar brand: logo + `Operations Console`
- Role label: `Administrator` (replaces "Super Admin" in the UI)
- Default intake sender: `Cargo Veltrix Intake Desk`
- Settings defaults: company `Cargo Veltrix`, email `{{EMAIL}}`, phone `{{PHONE}}`, address `{{HQ_ADDRESS}}`, currency `USD` (editable)
- *Added 2026-09-29 with 3.13 (owner to confirm):* login field placeholder `Password`, busy state `Signing in…`; the operator card and profile menu show `Administrator` · `Operations Console` (replacing "Terminal Dispatcher #01" / "Root Dispatch"); menu links `Settings` · `Document Center`.

## 11. Generated documents (waybill, BOL, invoice, POD, seal label)
- Header: logo + `Cargo Veltrix` + `{{HQ_ADDRESS}} · {{EMAIL}} · {{DOMAIN}}`
- Title labels: `Air Waybill / House Waybill` (air), `Bill of Lading` (ocean/road), `Commercial Invoice`, `Proof of Delivery`, `Security Seal Record`
- ID line: `Tracking ID / Waybill No.: CV7K2M9P`
- Pouch line: `Cargo Veltrix Tamper-Evident Document Pouch · Seal No. CV-SL-######`
- Footer: `This document was generated by Cargo Veltrix. Carriage is subject to Cargo Veltrix's Shipping Terms at {{DOMAIN}}/#/legal.`
- *Added 2026-09-29 with 3.12 (owner to confirm):* the Document Center also produces three types not named above, titled `Shipping Label`, `Shipment Receipt` and `Certificate of Cargo Insurance`. Charge lines: `Transport` · `Oversize handling` · `Special handling`, totals `TOTAL DUE` / `TOTAL PAID`. Insurance certificate text: `The cargo described below is insured by {insurer} under policy {policy no.}, subject to that policy's terms, conditions and exclusions.` and claims line `Tell Cargo Veltrix about any loss or damage within 7 days of delivery, quoting the tracking ID above, with photos and proof of value.` (7 days: same [confirm] as Help §8.2). **Proof of Delivery** and **Security Seal Record** have no document type yet (see tracker Blocked).

## 12. Image alt text
Approved 2026-09-26; photos replaced with free stock 2026-10-02 (sources and photographers in `images/free-stock/SOURCES.md`). Files are generated into `Public/images/site/` by `scripts/optimize-images.mjs`.
No photo shows the Cargo Veltrix name or any other company's branding, so the alt text describes only what is in the picture. Each page uses its own photos (Track Result reuses the Track header photo on purpose).

| Image (slot) | Source | Alt |
|---|---|---|
| hero-home / hero-home-mobile | images/free-stock/hero-home.jpg, hero-home-mobile.jpg | A busy container port at sunset |
| callback-banner | images/free-stock/callback-banner.jpg (3:1 crop) | (decorative background behind the Home callback form, empty alt) |
| services-hero | images/free-stock/services-hero.jpg (12:5) | An aerial view of ships loading at a container terminal |
| about-hero | images/free-stock/about-hero.jpg (12:5) | A wide warehouse aisle between orange pallet racking |
| about-story | images/free-stock/about-story.jpg | An operations coordinator holding a tablet between storage racks |
| about-compliance | images/free-stock/about-compliance.jpg (3:1 crop) | (decorative background behind the About compliance banner, empty alt) |
| track-hero | images/free-stock/track-hero.jpg (2:1 crop) | Two warehouse staff carrying boxes down a racking aisle |
| locations-hero | images/free-stock/locations-hero.jpg | A cargo ship in harbour at dusk |
| service-priority-express | images/free-stock/service-priority-express.jpg | A courier stacking boxes beside a delivery van |
| service-freight-linehaul | images/free-stock/service-freight-linehaul.jpg | A container ship being loaded by cranes, seen from above |
| service-vehicle-transport | images/veltrix/service-vehicle-transport.jpg | A car transporter trailer loaded with cars beside a road |
| service-secure-vault | images/veltrix/service-secure-vault.jpg | A padlocked latch on a yellow cargo door |
| industry-healthcare | images/veltrix/industry-healthcare.jpg | A courier holding a box labelled for medical delivery |
| industry-technology | images/veltrix/industry-technology.jpg | A warehouse worker handling a parcel marked fragile |
| industry-automotive | images/veltrix/industry-automotive.jpg | Rows of new vehicles waiting for shipment at a port terminal |
| industry-ecommerce | images/veltrix/industry-ecommerce.jpg | Couriers loading parcel boxes into a delivery van |
| track-result-vehicle | images/free-stock/track-result-vehicle.jpg | Lorry travelling along a highway beneath mountains at dusk |
| about-operations | images/free-pexels/about-operations.jpg (Home only) | A warehouse worker scanning stock while holding a tablet |
| about-team | images/free-pexels/about-team.jpg (cropped) | A warehouse coordinator checking a tablet |
| contact-team | images/free-stock/contact-team.jpg | Smiling warehouse team member holding a clipboard beside parcel shelves (slot kept; not placed on a page yet) |
| ship-hero | images/free-stock/ship-hero.jpg (CSS background, `ShipPage.css`) | (decorative background behind the Ship hero text) |
| quote-result-hero | images/free-stock/quote-result-hero.jpg (CSS background, `PublicQuoteResultPage.css`) | (decorative background behind the quote result header) |
| og-image | images/Cargo Veltrix Logo.png (white logo on Ink) | (social preview, no alt needed) |

`hero-globe-fallback` is produced in Prompt 24 from the 3D globe.

## 13. Legal pages: structure (plain-language draft; **lawyer review required before launch**)
Tabs: **Privacy Policy · Terms of Service · Shipping Terms · Insurance Policy · Cookie Policy · Accessibility**

- **Privacy Policy:** who we are ({{LEGAL_NAME}}, {{HQ_ADDRESS}}, {{EMAIL}}) · what we collect (sender/recipient details, shipment data, contact messages, basic analytics) · why (to carry shipments, customs, support, legal duties) · public tracking masks names and addresses · who we share with (carriers, agents, customs authorities, only as needed) · international transfers · how long we keep it · your rights (access, correction, deletion, objection) under applicable law, e.g. Nigeria's NDPA 2023, UK/EU GDPR · contact for privacy requests.
- **Terms of Service:** acceptance · use of the website and tracking · accounts and quotes · payment and invoicing · limitation of liability · governing law: {{JURISDICTION}}.
- **Shipping Terms:** booking and acceptance of goods · prohibited and restricted items · packaging responsibilities · dimensional weight (kg: L×W×H cm ÷ 5000 [confirm the divisor]) · surcharges (fuel, remote area, customs) · duties and taxes · delivery and proof of delivery · liability limits and declared value · claims (notification window, documents required) · return to sender.
- **Cookie Policy:** essential cookies only (admin session). Add analytics disclosure if analytics are added.
- **Accessibility:** commitment to WCAG 2.2 AA · reduced-motion support · how to report a barrier ({{EMAIL}}).

### 13.1 Draft text (added 2026-09-29 with 3.11, **lawyer review required**)
The text below is rendered from `src/data/legalDocs.ts`; change both together. Page H1: `Legal`. Each tab shows `Last updated: 28 December 2026`. The Head-office sentence is left out while {{HQ_ADDRESS}} is empty. {{JURISDICTION}} is not shown: the governing-law clause names "the country in which Cargo Veltrix is registered" until it is confirmed (TODO in the code). Differences from the outline above: no analytics are installed, so Privacy and Cookies say so; Cookies also lists the browser-storage keys and the third-party services the pages load.

**Privacy Policy**
1. *Who we are.*
   Cargo Veltrix ("we") runs this website and carries the shipments booked through it. Our head office is at {{HQ_ADDRESS}}. For anything about your personal data, write to {{EMAIL}}.
2. *What we collect.*
   - Sender and recipient details you give us when you book or ask for a quote: names, company, phone numbers, email and delivery addresses.
   - Shipment data: contents, weights, sizes, declared value, and the scans and events recorded as the shipment moves.
   - Messages you send us through the contact, callback and support forms.
   - Basic technical data: when your browser loads our pages, maps and fonts, the servers involved receive your IP address. We do not use analytics or advertising tools.
3. *Why we use it.*
   - To collect, carry and deliver your shipments.
   - To prepare customs and shipping documents.
   - To answer your questions, handle claims and keep you updated.
   - To meet our legal, tax and customs duties.
4. *Public tracking.*
   Anyone with a tracking ID can follow a shipment. The public tracking page shows only the city and country for each end of the journey, and masks names, phone numbers and email addresses.
5. *Who we share it with.*
   We share only what each party needs to move your shipment: carriers, agents and handlers on the route, and customs and other authorities. We do not sell personal data.
6. *International transfers.*
   Because we move goods across borders, shipment details travel with them to the countries on the route. We share only what carriage and customs require.
7. *How long we keep it.*
   We keep personal data only as long as we need it for the purposes above, including the periods set by tax, customs and transport record-keeping rules.
8. *Your rights.*
   Depending on where you live (for example under Nigeria's Data Protection Act 2023, or the UK or EU GDPR), you can ask to see the personal data we hold about you, correct it, delete it, or object to how we use it. You can also complain to your data protection authority.
9. *Privacy requests.*
   Email {{EMAIL}} with your request and, if it concerns a shipment, its tracking ID. We may ask you to confirm your identity before we act on it.

**Terms of Service**
1. *Accepting these terms.*
   By using this website you agree to these terms. When you book a shipment, our Shipping Terms also apply.
2. *Using the website and tracking.*
   You can use this website to ask for quotes, book shipments and track them. Please don't misuse it: no automated collection of tracking data, and no attempts to reach other people's shipments or our internal systems.
   Tracking updates depend on scans along the route and can be delayed. They are for information and are not a guarantee of delivery times.
3. *Quotes and bookings.*
   A quote is valid until the date shown on it and covers the shipment you described. If the shipment turns out different (for example heavier, larger or with other contents), the price may change. A booking is confirmed when you receive a tracking ID.
4. *Payment and invoicing.*
   We invoice each shipment, or as agreed with you in writing. Payment is due as stated on the invoice. Duties, taxes and charges set by authorities are extra unless your quote says otherwise.
5. *Limitation of liability.*
   As far as the law allows, we are not liable for indirect or consequential losses arising from your use of this website. Our liability for shipments is set out in the Shipping Terms.
6. *Changes to these terms.*
   We may update these terms. The date at the top of this page shows the current version.
7. *Governing law.*
   These terms are governed by the laws of the country in which Cargo Veltrix is registered. Nothing in them takes away rights you have under the consumer law of the country where you live.

**Shipping Terms**
1. *Booking and acceptance.*
   We accept a shipment when we collect it, or you hand it to us, and it has a tracking ID. We may inspect, refuse or hold any shipment that does not meet these terms or the law.
2. *Prohibited and restricted items.*
   You must not send anything that is illegal in the origin, transit or destination country. Items such as dangerous goods, cash, weapons, live animals and perishables are either prohibited or need our agreement before booking. Rules vary by country, so ask us before you book.
3. *Packaging.*
   You are responsible for packing your shipment to withstand normal handling: use a strong outer box, cushion every item and seal all seams. For high-value items, ask for our high-security packaging.
4. *Chargeable weight.*
   We charge on the greater of the actual weight and the dimensional weight. Dimensional weight in kg = length × width × height in cm ÷ 5000.
5. *Surcharges.*
   Fuel, remote-area and customs-related surcharges may apply. Every known surcharge is shown on your quote.
6. *Duties and taxes.*
   Who pays duties and taxes is agreed at booking: either the sender (duties paid) or the recipient (duties unpaid).
7. *Delivery and proof of delivery.*
   We deliver to the address on the booking. The delivery time and the name of the person who signed are recorded against your tracking ID as proof of delivery.
8. *Liability and declared value.*
   Our liability for loss or damage is limited. Unless you declare a value and take extended cover when you book, compensation is limited to the standard liability for your service and route, as confirmed at booking. We are not liable for delays or for indirect losses.
9. *Claims.*
   Tell us within 7 days of delivery. Include your tracking ID, a description of the problem, photos of the goods and the packaging, and proof of value (for example the commercial invoice). We will open a claim and keep you updated.
10. *Return to sender.*
   If a shipment cannot be delivered or cleared through customs, we contact the sender. It may be returned at the sender's cost; a return gets its own tracking ID.

**Insurance Policy** (text supplied by the owner, 2026-12-28)
1. *Insuring your cargo.*
   At Cargo Veltrix, we strongly recommend insuring your cargo to protect against potential risks during transit. Cargo insurance provides essential coverage for loss, damage, or theft of your goods while they are in our care or under transportation.
2. *Mandatory insurance.*
   All shipments must be fully insured before dispatch. This mandatory insurance helps ensure your cargo receives the highest level of care and attention throughout the journey.
3. *What cargo insurance covers.*
   Our cargo insurance protects the declared value of your goods plus associated shipping costs. It covers risks such as:
   - Loss of cargo
   - Physical damage during handling or transit
   - Theft
   Coverage is available for all modes of transport we offer, including Air Logistics, Sea Freight, Land/Road Freight, and Rail Freight.
4. *Maximum declared value and premiums.*
   You can insure your cargo up to a maximum declared value (currently up to US$50,000 per shipment, subject to change). Please contact us for higher-value shipments.
   Insurance premiums are calculated based on the declared value of the goods, the route, and the mode of transport.
5. *Why insurance is important.*
   In the logistics and freight industry, insurance provides peace of mind by reducing financial risks associated with loss, damage, or unexpected events in the supply chain. It helps safeguard your business and ensures smooth continuity of operations.
6. *Who pays for shipping insurance.*
   The buyer (importer) is generally responsible for paying the insurance premium. However, the seller or shipper can arrange the insurance on behalf of the buyer. In case of any claim, our team will assist with the claims process.
7. *Refund policy on insurance.*
   Please note that the insurance premium is non-refundable once the shipment has arrived. Insurance is a protective service and cannot be refunded upon successful delivery.
8. *Limitations.*
   Certain items may have restrictions or require additional underwriting (e.g., high-value electronics, perishables, hazardous materials, or fragile goods). Our team will advise you during the quoting process.
9. *How to insure your shipment.*
   - Provide your cargo details when requesting a quote.
   - Declare the accurate value of your goods.
   - Opt for insurance during booking.
   - Pay the insurance premium together with your freight charges.
   Our experienced team is ready to help you choose the right level of protection for your shipment.

**Cookie Policy**
1. *Cookies we use.*
   We use one essential cookie, cv.sid. It keeps Cargo Veltrix staff signed in to our operations console for up to 12 hours. It is not set for visitors to the public website.
   We do not use analytics or advertising cookies. If we add analytics, we will update this page and ask for your consent where the law requires it.
2. *Choices saved in your browser.*
   Some pages remember a few choices in your browser's local storage. This data stays on your device and is not sent to us:
   - cv_recent_tracking: tracking IDs you looked up recently, so you can open them again.
   - cv_units: whether you prefer metric or imperial units.
   - cv_live_shipment_stream: the latest update for a shipment you are viewing, so other open tabs stay in step.
   You can clear these at any time in your browser settings.
3. *Other services our pages use.*
   Our pages load map tiles from Esri (ArcGIS) and use OpenStreetMap Nominatim and OSRM to look up addresses and routes. Fonts and photos are served from our own site. These services receive your IP address when your browser contacts them.

**Accessibility**
1. *Our commitment.*
   We want everyone to be able to track, book and contact us. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA across this website.
2. *What we do.*
   - Forms, buttons and menus work with a keyboard, and form fields have labels.
   - Images have text alternatives, and text is sized and coloured to stay readable.
   - Animated maps respect your device's reduced-motion setting.
   - Tracking pages give the route and every scan as text, not only on the map.
3. *Report a barrier.*
   If something on this website is hard to use, email {{EMAIL}}. Tell us the page and what happened, and we will help you get what you need another way while we fix it.

Still **[confirm]** (shown as written): the dimensional-weight divisor 5000 (Shipping Terms 4) and the 7-day claims window (Shipping Terms 9, same as Help §8.2).

---

## 14. Customer reviews (`#/reviews`, added 2026-12-13, **owner to confirm**)

Anyone can submit a review; **nothing appears on the site until an administrator publishes it** (owner decision
2026-12-13). Moderation is by content, never by star rating (see "About these reviews" below). No structured-data
star markup: search engines don't show stars for reviews a business hosts about itself.

### 14.1 Page meta and navigation
- `<title>`: `Customer Reviews | {{COMPANY}}`
- Meta description: `Read what customers say about shipping with {{COMPANY}}, and share your own experience. Our team checks every review before it appears.`
- Header and mobile drawer: `Reviews` (after About). Footer *Company* column: `Customer Reviews` (replaces `Our Services`, which repeats the Services column).

### 14.2 Summary band
- Eyebrow `CUSTOMER REVIEWS` · H1 `{{COMPANY}} reviews`
- With **3 or more** published reviews: the average to one decimal place (e.g. `4.4`), the stars, the rating word, and `Based on {n} reviews`.
- With fewer than 3: `Not enough reviews for an overall rating yet` · `We show an overall score once at least three customers have reviewed us.`
- Call to action: button `Write a review` · `Has your cargo arrived? Tell others how we did.`
- Rating words (stars 1–5): `Very poor` · `Poor` · `Fair` · `Good` · `Excellent`

### 14.3 Sidebar
- `Rating breakdown`: one bar per star level, `5 stars` … `1 star`, with the percentage. Clicking a bar filters the list; `Clear filter`.
- **About these reviews**
  1. `Anyone who has used our services can write a review.`
  2. `Our team checks every review before it appears. We publish positive and negative reviews alike.`
  3. `We only turn down reviews that contain personal data, abusive language, advertising or content unrelated to a shipment, and we never edit your words.`
  4. `"Verified shipment" means our team matched the review to a real {{COMPANY}} shipment.`

### 14.4 Review list
- Toolbar: `{n} reviews` · sort `Most recent` · `Highest rated` · `Lowest rated` · active filter chip `{n} stars` with a clear (×) button
- Card: name, country, the stars, the date it was published, the title, the review, `Date of experience: {Month YYYY}`, the service used, badge `Verified shipment` (only when verified)
- Company reply block: `Reply from {{COMPANY}}` + the reply date
- Long reviews: `Read more` · `Show less`. Sort label `Sort by`.
- More: `Show more reviews` · busy `Loading…`
- No reviews yet: `Be the first to review us` · `Your review helps other shippers choose with confidence.` · `Write a review`
- No match for a filter: `No {n}-star reviews yet.` · `Clear filter`
- Error: `We couldn't load reviews just now. Please try again in a moment.` · `Try again`

### 14.5 Write a review (`#/reviews/write`)
- H1 `Write a review` · lead `Share how your shipment went. We read each review before publishing it.`
- `Rate your experience` (star picker with the rating words from §14.2)
- `Give your review a title` · placeholder `Sum up your experience in one line`
- `Your review` · placeholder `What did you ship, how was the communication, and did it arrive as expected?` · hint `At least 40 characters`
- Optional fields carry the tag `Optional`. Back link above the H1: `{{COMPANY}} reviews`.
- `Which service did you use?` (optional) · the four service names (Quote/Ship forms) · `Not sure`
- `Date of experience` (optional; not in the future)
- `Tracking ID` (optional) · hint `Helps us confirm your shipment. It's never shown publicly.`
- `Your name` · hint `We show your first name and the initial of your last name, e.g. "Amara O."`
- `Email address` · hint `Only our team sees this. We use it only if we need to check your review.`
- `Country`
- Consent (required): `I confirm this review is about my own experience, that I haven't been paid or offered anything to write it, and I agree to {{COMPANY}} publishing it with my first name, last initial and country.`
- `How we handle your data:` link `Privacy Policy`
- Button `Submit review` · busy `Submitting…`
- Errors: `Please choose a star rating.` · `Please add a title.` · `Your review needs at least 40 characters.` · `Please enter your name.` · `Please enter a valid email address.` · `Please choose your country.` · `Please confirm the statement above.` · `The date of experience can't be in the future.` · `Tracking IDs are 8 characters and start with {{TRACKING_PREFIX}}, e.g. {{TRACKING_ID_EXAMPLE}}.` · rate limit `Too many reviews from this connection. Please try again later.`
- Success: `Thank you for your review` · `Your review {reference} is with our team. Once it's approved, it will appear on this page.` · buttons `Back to reviews` · `Track a shipment`
- Reference: `CV-REV-######` (BRAND_GUIDE §7)

### 14.6 Admin console: Reviews
- Sidebar `Reviews` (badge `{n} NEW` for pending) · description `Approve customer reviews before they appear on the public site.`
- Filters `Pending` · `Published` · `Hidden` · `Rejected` · `All`
- Card details: email, country, tracking ID with `Matches a shipment` / `No matching shipment`, submitted date, reference
- Actions: `Publish` · `Reject` · `Hide from site` · `Move back to pending` · `Mark as verified` · `Remove verified` · `Reply` · `Save reply` · `Remove reply` · `Delete permanently` (confirm: `Delete this review permanently? This can't be undone.`)
- Reject reasons: `Personal data` · `Abusive or offensive` · `Spam or advertising` · `Not about our service` · `Duplicate` · `Not a genuine experience`
- Stats: `Waiting for review` · `Published` · `Public average` · `Hidden / rejected`. Empty states: `No reviews yet` / `Nothing waiting for review` + `New reviews from the public Reviews page will appear here.`; `No reviews match` + `Try another filter or clear the search.` Reply editor label `Reply from {{COMPANY}}`, reject picker `Reason for rejecting` · `Choose a reason…`.
- Note above the actions: `Reviews are published exactly as written. Reject a review only for the reasons listed, never for its rating.`
