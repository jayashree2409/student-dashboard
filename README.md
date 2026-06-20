# Student Dashboard Prototype

A futuristic student learning dashboard built using Next.js, Supabase, Tailwind CSS, and Framer Motion.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Supabase
- Framer Motion
- Lucide React

## Features

- Bento Grid Layout
- Dark Mode UI
- Dynamic Course Cards
- Data fetched from Supabase
- Server Component Data Fetching
- Animated Progress Bars
- Loading Skeleton Screen
- Error Handling
- Sidebar Navigation
- Responsive Design
- Framer Motion Animations

## Architecture

### Server Components

Course data is fetched securely from Supabase using Next.js Server Components.

### Client Components

Interactive UI components such as:

- Sidebar
- Hero Card
- Activity Card
- Course Card

use Framer Motion for animations.

## Database Schema

### courses

| Column      | Type      |
| ----------- | --------- |
| id          | uuid      |
| title       | text      |
| progress    | integer   |
| icon_name   | text      |
| created_at  | timestamp |

## Challenges Faced

- Dynamic icon rendering from database values
- Responsive Bento Grid layout
- Implementing Framer Motion animations
- Handling loading and error states

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```