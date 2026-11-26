# HaramainTravel — Hajj & Umrah Travel Website (Academic UI/UX & UAT Prototype)

> **"A Journey of Faith, A Journey of a Lifetime."**

HaramainTravel is a fictional Hajj and Umrah travel agency prototype created for an academic UI/UX and User Acceptance Testing (UAT) project. All package prices (IDR), departure schedules, hotel names, flight routes, testimonials, and WhatsApp/office details are illustrative sample data.

## Project Structure

```text
haramain-travel/
  index.html            # Homepage (Hero, Why Choose Us, Featured Umrah & Hajj, Process, Testimonials, FAQ, CTA)
  umrah-packages.html   # Dedicated Umrah sample packages & filters
  hajj-packages.html    # Dedicated Hajj sample packages & filters
  packages.html         # Full Umrah & Hajj catalog with interactive search, category, duration, budget & sort filters
  package-detail.html   # Dynamic package details (?id=...) with overview, included/excluded, itinerary & demo WhatsApp
  guide.html            # Educational preparation guide & interactive localStorage travel checklist
  gallery.html          # Responsive gallery (Masjid al-Haram, Kaaba, Masjid Nabawi, Makkah, Madinah) + lightbox
  testimonials.html     # Sample pilgrim stories with Umrah/Hajj filters
  about.html            # Brand story, vision/mission/values & sample leadership personas
  contact.html          # Demo WhatsApp modal, contact info & JS-validated consultation form
  css/
    style.css           # Core design system (warm ivory, sage green, muted gold, dark green typography)
    responsive.css      # Tablet & mobile breakpoints + reduced-motion support
  js/
    main.js             # Mobile menu, sticky header, FAQ accordion, WhatsApp demo modal, checklist, gallery lightbox
    packages.js         # Sample package dataset, filtering/sorting & package detail renderer
    contact.js          # Accessible client-side form validation & demo confirmation summary
  assets/
    images/             # Custom architectural SVG illustrations
```

## Running Locally

You can run the site either directly in your browser or via a simple local static web server (recommended).

### Option 1: Using Node.js
```bash
npx serve .
```
Then open the printed `http://localhost:...` URL in your browser.

### Option 2: Using VS Code Live Server
1. Open the `haramain-travel` folder in VS Code.
2. Right-click `index.html` and select **Open with Live Server**.

### Option 3: Using Python
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080`.
