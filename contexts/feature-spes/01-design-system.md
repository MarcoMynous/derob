Read `AGENTS.md` before starting. 

We're adding the design system and UI primitive components. 

Install and configure `shadcn/ui`. 

Add these shadcn components to the project:
- Button
- Card
- Input
- Dialog
- Textarea
- Tabs
- ScrollArea

Do not modify the generated `components/ui/*` files after installation.

Also install `lucide-react` for icons.

Create `lib/utils.ts` with a reusable "cn" function for Tailwind CSS class merging.

Ensure all components match the existing dark theme in `globals.css`.

### Check when done 

- All componenst import without errors.
- `cn()` works properly.
- no default light styling appears.