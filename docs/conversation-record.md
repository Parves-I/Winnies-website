# Winnies Kitchen Costing App — Conversation Record

*Exported 11 December 2026. Each request is followed by what was built or found. The admin password shared in the chat is left out of this file for safety.*

---

## Contents

1. Kitchen recipe costing document
2. Designed PDF
3. Interactive costing engine
4. Brand redesign, staff logins and hosting on Vercel
5. Menu cards and B2B bulk discounts
6. Vendors, Recipe book and Packaging
7. Vercel setup check and live database
8. Fixing "Something went wrong" when saving
9. Dine-in and takeaway cost split
10. Stock and indent tab
11. Offer letters tab
12. Licences and compliance tab with renewal reminders
13. Yield units for cakes (question)
14. Sign-in failure: storage paused
15. Where things are

---

## 1. Kitchen recipe costing document

**Request:** Create a kitchen recipe document from the price list (*Book_1.pdf*) and the Bueno cookie recipe (*Untitled_document-2.pdf*). Cover product pricing and food cost per cookie, using these overhead ranges:

| Cost head | Range |
|---|---|
| Labour | 15–20% |
| Rent | 5–10% |
| Packaging | 3–5% |
| Electricity and gas | 3–5% |
| Storage and refrigeration | 1–3% |
| Food wastage | 2–3% |
| Marketing | 2–5% |
| Cleaning and hygiene | 1–2% |
| Equipment depreciation | 1–3% |
| Maintenance and repairs | 1–2% |
| Administrative | 1–2% |
| Payment processing | 0–2% |
| Miscellaneous | 1–2% |
| Net operating profit target | 15–20%, before income tax and financing costs |

Also add ROI, and prices for B2B, B2C and Swiggy, with Swiggy commission at 30%.

**Done:** Made as a Claude Doc. It has the food cost per cookie, each overhead, ROI, and B2B, B2C and Swiggy prices.

## 2. Designed PDF

**Request:** Give it as a designed PDF.

**Done:** Designed PDF version produced.

## 3. Interactive costing engine

**Request:** An interactive engine with one database for all products:
- edit, add and remove ingredient prices
- add a new recipe with its SOP, with food cost calculated automatically
- a main-page table of the SOPs
- a UI that is very easy to navigate and understand

**Done:** Built as the **Winnies Kitchen Costing** app:
- **Ingredient database:** edit prices inline; add and remove ingredients.
- **Recipes:** paste or upload a recipe and its SOP; items are matched to the price list and costed automatically.
- **Recipe card:** shows food cost per unit and the full overhead breakdown.
- **Prices:** B2C, B2B and Swiggy prices with ROI.
- **Main page:** a sortable table of all recipes.

**Pricing method:**
- Food cost = ingredient cost per unit + a price buffer.
- B2C = food cost ÷ (100% − overheads − profit), rounded up.
- B2B = cost without marketing and payment charges, plus a B2B profit margin.
- Swiggy = B2C ÷ (1 − 30%).

## 4. Brand redesign, staff logins and hosting on Vercel

**Request:** Redesign the UI to the Winnies brand identity, add staff logins with an ID and password, and host it on a Vercel URL.

**Done:**
- **Brand:** Berry #79121a, Dark Cocoa #461318, Warm White, Soft Mist #eaeaea, the Winnies logo and illustrations.
- **Logins:** staff ID and password with three roles:
  - **Admin:** everything, including settings, team and offer letters
  - **Editor:** prices and recipes
  - **Viewer:** look only
- **Records:** every change is stamped with who made it.
- **Hosting:** live at **https://winnies-costing.vercel.app**, with data in a private Vercel Blob store.
- **Two versions:** the app also runs as a Claude artifact. The live site and the Claude version keep **separate data**.

## 5. Menu cards and B2B bulk discounts

**Request:** A Menu card button that downloads PDFs (B2C rates, B2B rates and per-piece rates), and a panel to set bulk-order discount percentages for B2B.

**Done:**
- **Menu card PDF**, in three types:
  - customer menu
  - B2B rate card with the bulk tiers
  - per-piece rate card
- **Cost settings:** a "B2B bulk discounts" panel, for example 50+ pieces 3% off, 100+ 5% off, 250+ 8% off. Any tier that would sell below cost is flagged.

## 6. Vendors, Recipe book and Packaging

**Request:**
- A Vendors list with phone numbers.
- A Recipe book for trial SOPs, recipes and feedback.
- A Packaging tab, like Ingredients, for butter paper, boxes and so on, so actual packaging can be added inside a recipe instead of the packaging %.
- For B2B, the option to switch packaging off or use a bulk pack.

**Done:**
- **Vendors:** grouped by category, with tap-to-call and copy-number buttons.
- **Recipe book:** trials with status (Testing, Approved, Dropped), versions, and star-rated feedback. "Next trial" copies a trial as the next version; "Move to Recipes" turns it into a costed recipe.
- **Packaging:** per-piece rates. Packing items listed in a recipe replace the 4% allowance.
- **B2B packaging options:** same as B2C, no packaging, or a bulk pack with a set number of pieces per pack.

## 7. Vercel setup check and live database

**Question:** Is everything configured properly in Vercel, and does the live site have a separate database?

**Answer:**
- The latest code was live and the Blob storage was connected.
- Yes, the live site keeps its own database, separate from the Claude version. It starts with the starter data.

## 8. Fixing "Something went wrong" when saving

**Issue:** Saves failed with "Something went wrong on our side".

**Cause and fix:**
- The storage refused every save as a version conflict (an ETag format mismatch). It was fixed by reading the version tag from the storage API.
- A follow-up mistake in that fix (empty lists treated as errors) was also corrected and deployed.

## 9. Dine-in and takeaway cost split

**Request:** In each recipe, separate cost breakdowns for dine-in and for takeaway (with packaging details), and separate dine-in and takeaway rates.

**Done:**
- **Price cards:** each recipe now shows Dine-in, Takeaway, B2B and Swiggy.
- **Cost split table:** dine-in and takeaway side by side, line by line, with each takeaway packing item listed.
- **Packaging rules:** dine-in never carries the packaging %. Takeaway uses the listed packing items, or the % allowance if none are listed. Optional dine-in serving items (tissue, wooden fork) can be added.
- **Swiggy:** now based on the takeaway price.
- **Menu cards:** show both dine-in and takeaway prices.

**Example (Bueno cookie):**

| | Dine-in | Takeaway |
|---|---|---|
| Rate | ₹215 | ₹260 |
| Packaging | — | ₹15.50 (box ₹15 + butter paper ₹0.50) |

Swiggy works out to ₹375.

## 10. Stock and indent tab

**Request:** A tab for kitchen stock indents (based on a Material Indent Form; the company name on that form was not to be copied), with opening and closing kitchen stock and a cumulative option.

**Done:**
- **Indents:** the indent form with these fields:
  - number, department and date
  - items with unit, stock in hand, stock required, quantity issued, unit price and need to purchase
  - receiver name and designation
  - Demand by (HOD), Approved by (GM/OM) and Issued by (Store & Purchase)
  - status: Requested, Approved or Issued
- **Indent PDF:** same layout as the form, with the Winnies logo.
- **Daily stock count:** opening, received (from issued indents), closing (physical count) and used. Used = opening + received − closing.
- **Cumulative view:** opening and closing for any date range, with totals in ₹ and a CSV download.

## 11. Offer letters tab

**Request:** A database tab for the internship and job offer letters: fill in salary, name, address, tenure, other details and terms and conditions, store the record, and generate a PDF.

**Done:**
- **Two letter types:** job offer (designation, location, joining date, tenure, salary, hours, weekly off, paid leave) and internship offer (team, dates, field, optional stipend).
- **Extra content:** additional terms as bullet points, and terms and conditions on a second page with an acceptance signature line.
- **Editing:** a live preview beside the form. The letterhead and signatory can be changed.
- **Records:** saved with a reference number (for example WDB/JOB/26/001). **Reuse** copies the same terms for a new person.
- **PDF:** follows the original Canva design, with the logo, cinnamon roll, traced "W" mark and berry footer.
- **Access:** on the live site, only admins can see or edit offer letters.

## 12. Licences and compliance tab with renewal reminders

**Request:** A tab to store all the brand's licences (MSME, GST, FSSAI, Labour, Corporation, Fire and other compliances). Each entry needs:
- an uploaded licence PDF
- an expiry date, with a pop-up reminder bar when the app is opened 15 days before
- a contact person's phone number for renewal

The dashboard should show the uploaded document, document name, renewal contact and other details.

**Done:**
- **Each entry stores:** name, category, licence number, issued by, holder and premises, issue and expiry dates (or "does not expire"), reminder window (15 days by default), renewal fee and notes.
- **Renewal contact:** name, phone (tap to call), email and role.
- **Document upload:** PDF, JPG or PNG, stored privately; up to 4 MB on the live site and 20 MB in the Claude version.
- **Dashboard:** counts of valid, due soon and expired licences, filters and search, a coloured status ("9 days left", "Expired 3 days ago"), and a View button.
- **Renewed button:** enter the new dates and upload the new document; the old one moves to history.
- **Reminder bar:** appears whenever the app is opened if any licence is due within its window or has expired. It shows days left and who to call. A red count appears on the Licences tab.

## 13. Yield units for cakes (question)

**Question:** Recipes like plum cake are sold by weight (500 g, 1000 g, 1500 g) rather than pieces. How should yield units be set up, for example a recipe for 1500 g of plum cake?

**Answer given:**
- **Today:** set the yield to 1 and the unit name to "1.5 kg cake" to cost the whole cake.
- **Proposed feature (not yet built):**
  - a proper yield unit: pieces, grams or kilograms
  - for cakes, enter the recipe for 1500 g and list the sizes sold (500 g, 1000 g, 1500 g)
  - the app works out food cost and dine-in, takeaway, B2B and Swiggy prices for each size, on recipe cards and menu cards

## 14. Sign-in failure: storage paused

**Issue:** Unable to sign in. The live site showed "Something went wrong on our side. Try again in a moment."

**Findings:**
- The server log showed the storage refusing to read: `BlobError: Failed to fetch blob: 403 Forbidden`.
- Vercel has **paused the Blob store** because the free (Hobby) plan's monthly allowance of **10,000 simple operations** was used up. On Hobby there is no extra charge, but storage can't be used until access resumes.
- **Root cause, an app design mistake:** the app checked for updates every 20 seconds, reading about 10 files each time without the cache. One open tab used about 1,800 operations an hour.
- **Data is not lost.** It is locked until the store is unblocked; the Vercel dashboard (Storage) shows the date access resumes.

**Options presented:**
1. **Upgrade Vercel to Pro** (about US$20 a month): should unlock the store and the data straight away.
2. **Stay on the free plan:** wait for the store to unlock (about 30 days), move app data to a free database (Upstash Redis via Vercel), keep licence PDFs in Blob storage, and copy the data across once it unlocks.

**Fix to be made with either option:** stop the constant 20-second reads; check for changes rarely and cheaply, and refresh after saving.

**Status:** waiting for the decision between options 1 and 2.

---

## 15. Where things are

| Item | Location |
|---|---|
| Live app | https://winnies-costing.vercel.app (staff ID `admin`) |
| Claude version | Winnies Kitchen Costing artifact on claude.ai (separate data) |
| Vercel project | `winnies-costing` (team "Parves' projects") |
| Data storage (live) | Private Vercel Blob store (currently paused) |
