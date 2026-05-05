# Architecture Context & Stack

We are utilizing a strict, highly scalable modern web stack. The application is strictly strongly-typed using TypeScript.

## Core Infrastructure Layers

| Layer | Technology | Role / Responsibility |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 + TypeScript | Full-stack app with strict server/client boundaries (App Router). |
| **UI** | Tailwind + shadcn/ui | Component composition, styling, and accessible "detailed minimalism" design. |
| **Auth** | Clerk | User identity, route protection, and metadata storage (Role: B2B vs B2C). |
| **Database** | Prisma + PostgreSQL | Relational metadata: users, design specs, orders, partner availability. |
| **Canvas & State** | Liveblocks + React Three Fiber | Real-time collaborative 3D canvas, instant texture mapping, and live presence. |
| **Background Tasks** | Trigger.dev | Durable AI generation workflows (prevents Next.js server timeouts during AI calls). |
| **Artifact Storage** | Vercel Blob | Extremely fast storage and delivery of 2D generated textures and Canvas snapshots. |

## Inter-layer Communication
*   The Next.js client never calls the AI API directly. It calls a Next.js Server Action, which triggers a Trigger.dev background job.
*   Trigger.dev saves the resulting asset to Vercel Blob, updates Prisma, and mutates the Liveblocks room state.
*   The client listens to Liveblocks and updates the React Three Fiber canvas reactively.

**The "2D to 3D" Pipeline Reality:**
To support high-end "All-Over Print" (AOP) and cut-and-sew manufacturing, the system isolates the editing environment from the 3D viewing environment.
1.  **2D Design Engine (Fabric.js):** The editing canvas is built using HTML5 Canvas (`Fabric.js`). It displays flat sewing patterns (e.g., Front Torso, Left Sleeve, Collar). Users apply AI-generated graphics and seamless textures to these specific 2D zones. 
2.  **The Bridge:** Upon clicking "Preview," a `canvas.toDataURL()` function executes, capturing the flat Fabric.js canvas as a transparent image file.
3.  **3D Preview Engine (React Three Fiber):** `@react-three/fiber` loads the physical `.glb` garment model. The captured 2D image from step 2 is then mapped directly to the corresponding UV coordinates of the 3D model, creating a seamless 3D rendering of the user's design.