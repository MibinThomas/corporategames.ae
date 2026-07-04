# Corporate Games UAE Landing Page

Official domain ownership and coming-soon landing page for **[corporategames.ae](https://corporategames.ae)**. 

This website officially states that `corporategames.ae` is registered, owned, and managed by **Sports 7 Group (SPORT7)**, the premier sports events and sports facility management agency in the UAE.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Vanilla CSS (no Tailwind, tailored design matches SPORT7 website look and feel)
- **Features:** 
  - Dynamic Google Fonts integration (`Manrope`)
  - Autoplayed, muted Vimeo video background (`953544105`) showcasing sports highlights
  - Highly responsive flex and grid layouts (Mobile, Tablet, Desktop support)
  - Micro-interactions (hover transitions, card scale-ups, badge pulse animations)
  - SEO optimized meta titles and descriptions
  - Hydration suppression for third-party browser extensions (like Tag Manager)

---

## 🚀 Getting Started

Follow these steps to run the landing page locally:

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18.x or 20.x+ recommended).

### 2. Install Dependencies
Run this command in the project root folder:
```bash
npm install
```

### 3. Run the Development Server
Launch the local server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the page.

### 4. Build for Production
Create the optimized production build:
```bash
npm run build
```

---

## 📂 Project Structure

```
corporategames.ae/
├── public/
│   └── assets/
│       └── Sport-7-logo-03.png  # Branding logo
└── src/
    └── app/
        ├── globals.css       # Global resets, color variables, stadium gradient styles
        ├── layout.tsx        # HTML root page structure & SEO metadata
        ├── page.module.css   # Module-scoped CSS rules for layout components
        └── page.tsx          # Page layouts (Header, Hero with video, Notice, About, Footer)
```

---

## ⚖️ License and Attribution
This project is owned and operated by **Sports 7 Group**. All rights reserved. 
For corporate events inquiries or collaboration opportunities, contact SPORT7 through the official website: [sport7uae.com](https://sport7uae.com/).
