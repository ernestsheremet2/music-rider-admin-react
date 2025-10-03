# Copilot Instructions for MUSIC_RIDER Admin React

## Project Overview
- **Stack:** Vite + React + TypeScript, Tailwind CSS, Supabase, Lucide React icons
- **Purpose:** Admin panel for managing equipment, tags, slugs, articles, and internationalization data
- **Data:** CRUD operations on Supabase tables (`equipment`, `tags`, `slugs`, `articles`, `international`, `equipment_tags`)

## Architecture & Data Flow
- **Entry Point:** `src/main.tsx` renders `App.tsx`
- **Navigation:** `Navigation.tsx` controls page switching; each page is a React component in `src/pages/`
- **Pages:**
  - `EquipmentPage.tsx`: Equipment CRUD, tag assignment (many-to-many via `equipment_tags`)
  - `TagsPage.tsx`, `SlugsPage.tsx`, `ArticlesPage.tsx`, `InternationalPage.tsx`: CRUD for respective tables
- **Supabase Integration:**
  - Connection in `src/lib/supabase.ts` using env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
  - All data operations use Supabase client
- **Icons:** Use Lucide React icons by name (see `EquipmentCard.tsx` and `EquipmentForm.tsx`)

## Developer Workflows
- **Start Dev Server:** `npm run dev`
- **Build:** `npm run build`
- **Preview Build:** `npm run preview`
- **Typecheck:** `npm run typecheck`
- **Lint:** `npm run lint` (uses ESLint config in `eslint.config.js`)
- **Tailwind CSS:** Configured in `tailwind.config.js`, used via class names in JSX

## Conventions & Patterns
- **UI:**
  - Use Tailwind CSS classes for styling
  - Use Lucide React for all icons (do not add other icon libraries)
  - Modal dialogs for forms (see EquipmentForm, etc.)
- **Data:**
  - All CRUD via Supabase client; no local state management libraries
  - Many-to-many relationships (equipment-tags) managed via `equipment_tags` table
  - All tables have RLS policies for public access (see `supabase/migrations/`)
- **TypeScript:**
  - Types for entities in `src/lib/supabase.ts`
  - Strict type checking enforced
- **Component Structure:**
  - Pages in `src/pages/`, shared components in `src/components/`
  - Navigation and page rendering handled in `App.tsx`

## Integration Points
- **Supabase:**
  - All data fetches, inserts, updates, deletes use Supabase JS client
  - Environment variables required in `.env` for Supabase connection
- **Icons:**
  - Icon names must match Lucide React (see https://lucide.dev/icons)

## Example Patterns
- **Fetching Data:**
  ```ts
  const { data, error } = await supabase.from('tags').select('*');
  ```
- **Assigning Tags to Equipment:**
  ```ts
  await supabase.from('equipment_tags').insert([{ equipment_id, tag_id }]);
  ```
- **Modal Form Usage:**
  ```tsx
  {showForm && <EquipmentForm ... />}
  ```

## Key Files & Directories
- `src/pages/`: Main CRUD pages
- `src/components/`: Shared UI components
- `src/lib/supabase.ts`: Supabase client and types
- `supabase/migrations/`: Database schema and policies
- `.env`: Supabase credentials
- `eslint.config.js`, `tailwind.config.js`: Linting and styling config

---
If any conventions or workflows are unclear, ask for clarification before making changes.
