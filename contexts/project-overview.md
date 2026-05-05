# CORE PROJECT OVERVIEW

**Platform Type:** B2B2C AI-Powered Web-to-Print Marketplace.
**Core Concept:** A digital supply chain bridging users (Creators) who design custom apparel using AI, and printing organizations (Vendors) who manufacture and ship the physical garments. The platform heavily utilizes a "2D to 3D" visual pipeline.

## 1. The Customer Experience (B2C Flow)
**Target User:** Individual creators, anime/manhwa fans, and amateur streetwear designers.
**Onboarding:** Quick authentication. Every new user receives 5 free AI Generation Tokens. 

**Navigation UI:** Bottom Tab Navigation (Mobile-first design).
*   **Home:** An "Inspiration Feed" of trending 3D designs created by others that users can interact with.
*   **Design (The Core Studio):** 
    *   **Center:** The Fabric.js 2D Canvas showing the flat garment puzzle pieces (Sewing patterns).
    *   **Left Panel:** Manual controls (Upload personal logos, add text layers, adjust base zone colors).
    *   **Right Panel:** The AI Engine (Input prompt, Token balance indicator, and recently generated images).
    *   **Action Button:** A "Preview 3D" button that triggers the 3D model pop-up.
*   **Companies:** A searchable directory of verified printing Organizations with 5-star ratings and supported garment types.
*   **Profile:** Saved design library, AI token purchasing portal, and live order tracking pipeline.

## 2. The Organization Experience (B2B Flow)
**Target User:** Physical printing companies and cut-and-sew tailors.
**Onboarding:** Strict B2B verification. Requires Company Name, physical address, hardware capabilities, and uploading photos of base blank inventory.

**Navigation UI:** Persistent Left Sidebar Navigation (Desktop-first).
*   **Dashboard:** Top-level metrics. "Total Platform Revenue," "Active Orders," and "Pending Payouts."
*   **Order Pipeline (Accept/Reject System):** A real-time data table of incoming user orders. Vendors MUST review the 2D print files. They click "Accept" (which captures the customer payment) or "Reject" with a mandatory reason.
*   **Revenue & Payouts:** Financial ledger and withdrawal portal.
*   **Trending Analytics:** Data showing the most popular AI prompts and color palettes currently trending on the platform.

## 3. Monetization & Marketplace Economics
The platform routes all financials via Paystack Split Payments across three streams:
*   **B2C AI Token Sales:** Customers purchase credits (e.g., ₦2,500 for 50 AI Tokens) to power the AI generations. 
*   **Marketplace Take-Rate:** The platform applies a percentage transaction fee on top of the vendor's price at checkout. When a vendor clicks "Accept" on an order, Paystack automatically splits the funds to route the platform tax.
*   **B2B Freemium SaaS Subscriptions:** 
    *   *Basic Tier (Free):* Vendor pays a higher transaction fee (15%) and is placed lower in the directory.
    *   *Pro Tier (₦15,000 / month):* Transaction fee drops (7%), vendor gets a "Verified Pro" badge, top directory ranking, and unlocks the "Trending Analytics" dashboard.