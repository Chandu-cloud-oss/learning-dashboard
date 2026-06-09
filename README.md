# LearnOS — Student Dashboard

A futuristic, animated student learning dashboard built with Next.js App Router, Supabase, Tailwind CSS, and Framer Motion.

## Architecture

### Server / Client Split

**Server Components** handle all data fetching:
- `app/dashboard/page.tsx` — top-level Server Component, renders the page shell
- `components/dashboard/CourseGrid.tsx` — async Server Component that calls `getCourses()` directly; never ships data-fetching logic to the client bundle
- `lib/data.ts` + `lib/supabase.ts` — server-only utilities using `@supabase/ssr`

**Client Components** handle interactivity and animation:
- `components/layout/Sidebar.tsx` — `"use client"` for `useState` (collapsed state), `usePathname`, and Framer Motion `layoutId`
- `components/dashboard/BentoGrid.tsx` — `"use client"` for staggered entrance animation container
- `components/dashboard/BentoCard.tsx` — `"use client"` for `whileHover` spring physics
- `components/dashboard/CourseCard.tsx` — `"use client"` for animated progress bar

### Data Flow

```
Supabase PostgreSQL
       ↓
 lib/supabase.ts (createServerClient via @supabase/ssr)
       ↓
 lib/data.ts → getCourses()
       ↓
 CourseGrid (async Server Component)
       ↓  wrapped in <Suspense>
 CourseCard[] (Client Component — animation only)
```

### Animation Strategy

- **Zero layout shift**: All animations use `transform` (`scale`, `translateY`) and `opacity` exclusively — never `width`, `height`, `top`, `left`, or any layout-triggering property (except the progress bar `width`, which is intentional and contained).
- **Staggered entrance**: `BentoGrid` uses Framer Motion `variants` with `staggerChildren: 0.08` so tiles fan in sequentially.
- **Spring physics**: Every hover and interaction uses `type: "spring"` with explicit `stiffness`/`damping` values for organic feel.
- **Sidebar active indicator**: Uses `layoutId="sidebar-active"` for FLIP-based layout animation between nav items.

## Setup

1. **Clone and install**
   ```bash
   git clone <your-repo>
   cd learning-dashboard
   npm install
   ```

2. **Create a Supabase project** at [supabase.com](https://supabase.com) and run this SQL:
   ```sql
   create table courses (
     id uuid primary key default gen_random_uuid(),
     title text not null,
     progress integer not null default 0,
     icon_name text not null default 'BookOpen',
     created_at timestamptz not null default now()
   );

   -- Seed data
   insert into courses (title, progress, icon_name) values
     ('Advanced React Patterns', 75, 'Code2'),
     ('PostgreSQL for Developers', 42, 'Database'),
     ('UI Design Fundamentals', 88, 'Palette'),
     ('Machine Learning Basics', 20, 'Brain');
   ```

3. **Set environment variables**
   ```bash
   cp .env.example .env.local
   # Fill in your Supabase URL and anon key
   ```

4. **Run locally**
   ```bash
   npm run dev
   ```

## Deployment (Vercel)

1. Push to GitHub
2. Import the repo in Vercel
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel's environment variable settings
4. Deploy

The `NEXT_PUBLIC_` prefix is required so the values are accessible in both server and client environments.

## Challenges & Decisions

- **Avoiding layout shifts on hover**: `scale(1.015)` was chosen over `translateY(-4px)` because translate can cause micro-repaints in some browsers when the element is near the edge of its stacking context. Scale is fully GPU-composited.
- **Dynamic icon resolution**: Lucide icons are resolved at render time via a static `ICON_MAP` object. This avoids dynamic `import()` waterfalls while keeping the bundle minimal — only icons used in the map are included.
- **Noise texture**: Applied via a pure CSS `::after` pseudo-element with an inline SVG data URI, avoiding an extra image request and keeping it GPU-composited.
