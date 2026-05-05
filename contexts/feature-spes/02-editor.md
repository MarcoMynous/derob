# 02 - AUTHENTICATION & ONBOARDING FLOW

**Platform:** Derob (PrintAI Hub / CyanPrint)
**Component Focus:** Unified Sign-Up, Sign-In, and Role Selection Pages
**Tech Stack Integration:** Next.js (App Router), Prisma, PostgreSQL (NeonDB), NextAuth.js (or Clerk)

## 1. Architectural Strategy: Unified Auth
To eliminate UX friction and prevent "User Not Found" errors, the platform utilizes a Unified Authentication model. There are no toggles for "Creator" vs. "Partner" on the login screen. The system only verifies identity (Email/Password or Google OAuth) first. Role designation happens strictly *after* account creation during the Onboarding Fork.

## 2. UI/UX Specifications (Sign-Up & Sign-In)
**Visual Theme:** Premium Light Mode (High-Trust SaaS)
**Background:** `bg-[#f8fafc]` (Soft slate-50)
**Card Surface:** Pure white (`bg-white`) with a subtle elevated shadow `shadow-[0_1px_3px_0_rgba(15,23,42,0.05)]`.

**Core Elements:**
*   **Navigation:** A clean back arrow button (`ArrowLeft` with "Back to Home" text) placed directly above the main login/register card (`flex justify-start` within the max-w container) to return users to the landing page (`/`).
*   **Brand Anchor:** A centered icon/logo (e.g., a print icon inside a `bg-primary-container` box) above the heading.
*   **Headings:** "Create your account" or "Welcome back" using `font-headline-md text-on-surface`.
*   **Input Fields:**
    *   Fields required for Sign-Up: `Full Name`, `Email Address`, `Password`.
    *   Fields required for Sign-In: `Email Address`, `Password`.
    *   Styling: `bg-surface-container-lowest` (white), with `border-outline-variant`. On focus, they use a soft cyan ring: `focus:ring-2 focus:ring-primary/20 focus:border-primary`.
*   **Primary Action Button:** 
    *   Color: `bg-[#0891b2]` (Deep Cyan) with a hover state of `hover:bg-[#0e7490]`.
    *   Interaction: Includes `active:scale-[0.98]` for a tactile, app-like click feel.
*   **Federated Auth:** A clean "Continue with Google" button with the standard Google 'G' vector, separated by an "OR" divider.
*   **Toggle:** The "Already have an account?" or "Don't have an account?" toggle must sit *below* the main white card (outside of it) at the bottom of the screen.
*   **Trust Signals:** Small, muted icons at the very bottom of the screen noting "Secure Encryption" and "Privacy Guaranteed" to establish B2B trust.

## 3. The Routing Logic (Next.js App Router)

**Path 1: Returning User (Sign-In)**
1. User enters credentials at `/login`.
2. NextAuth validates against NeonDB.
3. System checks the `role` column in the `User` table.
4. Route dynamically: 
   * If `role === 'CREATOR'`, redirect to `/feed` (Inspiration Engine).
   * If `role === 'VENDOR'`, redirect to `/dashboard` (Organization Pipeline).

**Path 2: New User (Sign-Up)**
1. User enters details at `/register`.
2. Prisma creates a new record in the `User` table with a default role of `UNASSIGNED`.
3. System instantly redirects to the Onboarding Fork (`/onboarding/role-selection`).

## 4. The Onboarding Fork (Role Selection Screen)
Immediately after a successful sign-up, the user is presented with a visually striking, split-screen choice using a Bento-style Grid. 

**Header Text:**
*   *H1:* "Welcome to Derob. How will you be using our tools today?"
*   *Subtitle:* "Choose the role that best describes your goals. You can always expand your workspace later."

**Selection UI Mechanics (The Bento Grid):**
The two options are presented as massive, clickable cards (`grid-cols-1 md:grid-cols-2`). Both cards feature a smooth border transition (`border-primary`), shadow elevation, and an abstract blurred background element (`blur-3xl`) on hover.

*   **Card A: "I am a Creator"**
    *   **Icon:** Brush (`material-symbols-outlined`), nested in a circular `bg-primary-container/10`. Scales up (`group-hover:scale-110`) on hover.
    *   **Subtext:** "Design custom apparel using AI and order high-quality prints."
    *   **Hover Action:** An arrow icon and text ("Get started as Creator") fades in using `opacity-0 group-hover:opacity-100`.
    *   **Database Action:** Updates Prisma `role` to `CREATOR`. Routes to the Creator Preferences Stepper.

*   **Card B: "I am a Printing Partner"**
    *   **Icon:** Print (`material-symbols-outlined`), nested in a circular `bg-secondary-container/30`. Scales up (`group-hover:scale-110`) on hover.
    *   **Subtext:** "Receive orders, manage printing pipelines, and grow your revenue."
    *   **Hover Action:** An arrow icon and text ("Register as Partner") fades in using `opacity-0 group-hover:opacity-100`.
    *   **Database Action:** Updates Prisma `role` to `VENDOR`. Routes to the high-friction B2B Verification Stepper.

**Contextual Visuals:**
Below the selection grid, an expansive, cinematic 21:9 aspect ratio image of a high-end creative workspace is displayed to ground the page and reinforce the platform's premium aesthetic.