# Progress Tracker & Phased Implementation

## Phase 1: Foundation & Identity
- [ ] Initialize Next.js 16 with TypeScript.
- [x] Install and configure Tailwind CSS and `shadcn/ui`.
- [ ] Setup Clerk Auth, configuring custom roles (B2B/B2C) in the Clerk dashboard.
- [ ] Initialize Prisma with NeonDB PostgreSQL. Write schema for Users, Designs, and Orders.

## Phase 2: The Studio & Canvas
- [ ] Set up the UI layout (Left Panel, Center Canvas, Right Panel) with dark/light theming.
- [ ] Implement React Three Fiber.
- [ ] Load base `.glb` models (Shirts, Trousers) into the canvas. Add basic lighting and camera controls.

## Phase 3: AI & Durable Workflows
- [ ] Integrate Vercel Blob for asset storage.
- [ ] Set up Trigger.dev.
- [ ] Build the Trigger.dev background job: taking a text prompt, hitting an AI image model, saving the result to Vercel Blob, and saving the URL via Prisma.

## Phase 4: Real-Time Sync
- [ ] Implement Liveblocks.
- [ ] Connect the UI to a Liveblocks Room.
- [ ] Configure the Trigger.dev job to update the Liveblocks state upon completion, mapping the new Vercel Blob texture onto the 3D model automatically.

## Phase 5: The Marketplace
- [ ] Build the B2B Organization Dashboard (Kanban style).
- [ ] Implement Stripe Connect for complex payment routing and platform commission.
- [ ] Finalize the order handoff flow: packaging the 3D specs, size, and Vercel Blob URLs into a secure B2B work order.

## Future Phases
*   [ ] Integrate React Three Fiber for the 3D preview modal.
*   [ ] Connect Replicate API for the AI generation token loop.
*   [ ] Build the Organization B2B Dashboard.
*   [ ] Integrate Paystack Split Payments.