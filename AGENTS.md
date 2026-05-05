<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Autonomous Workflows, Service Agents & AI Instructions

## Application Building Context

Read the following files in order before implementing or making any architectural decision:

1. `context/project-overview.md` – product definition, goals, features, and scope
2. `context/architecture-context.md` – system structure, boundaries, storage model, and invariants
3. `context/ui-context.md` – theme, colors, typography, canvas design, and component conventions
4. `context/code-standards.md` – implementation rules and conventions
5. `context/ai-workflow-rules.md` – development workflow, scoping rules, and delivery approach
6. `context/progress-tracker.md` – current phase, completed work, open questions, and next steps

Update `context/progress-tracker.md` after each meaningful implementation change.

If implementation changes the architecture, scope, or standards documented in the context files, update the relevant file before continuing.

---

## 1. The Generation Agent (Trigger.dev + AI)
*   **Trigger:** User clicks "Generate" on the frontend.
*   **Action:** A durable Trigger.dev task starts. It calls the chosen Image AI (e.g., OpenAI DALL-E 3 or Replicate).
*   **Processing:** It receives the base64 or URL, processes the aspect ratio, and uploads the final texture to **Vercel Blob**.
*   **Completion:** It writes the new Vercel Blob URL to the Prisma Database.

## 2. The Real-Time Sync Agent (Liveblocks)
*   **Role:** Acts as the nervous system between the database and the UI.
*   **Action:** When Trigger.dev completes a generation, a webhook or Server Action updates a Liveblocks Room.
*   **Result:** The frontend, subscribed to this Room, instantly receives the Vercel Blob URL and updates the `meshStandardMaterial` on the 3D model without the user ever refreshing the page.

## 3. The Matchmaking & Finance Agent (Stripe Connect)
*   **Role:** Handles the complex B2B/B2C split.
*   **Action:** When an order is placed, this agent calculates the platform commission. It uses Stripe Connect Destination Charges to charge the consumer, instantly route the wholesale cost to the B2B partner's account, and retain the platform fee.