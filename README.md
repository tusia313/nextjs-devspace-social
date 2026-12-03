# DevSpace Social ☕✨

A cozy social app for developers to connect, share ideas, and build cool stuff together — built from scratch with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

> 🚧 **Work in progress!** I'm actively building this project step by step to level up my full-stack Next.js skills. Core routing, custom styling, API routes, and static generation are already live — authentication and database features are up next!

---

## Sneak Peek 📸

### Home & Navigation
![DevSpace Social Home](./screenshots/home.png)

### About Page (`/about`)
![DevSpace Social About Page](./screenshots/about.png)

### Dynamic Blog Post (`/blog/[slug]`)
![DevSpace Social Blog Post](./screenshots/blog-post.png)

---

## What's Under the Hood 🛠️

- **Next.js (App Router)** — Server Components, file-based routing & Route Handlers
- **TypeScript** — keeping props, API responses, and params clean and bug-free
- **Tailwind CSS** — custom color tokens & typography configured in `globals.css`
- **Google Fonts** — `Fraunces` + `Plus Jakarta Sans` via `next/font/google`
- **Coming soon:** Auth.js, Prisma ORM & PostgreSQL 🗄️

---

## What Works So Far ✅

- **Persistent Navigation:** Sticky `NavMenu` across all pages with smooth client-side navigation (`next/link`) and clean semantic HTML.
- **Custom Theme:** Coffee-inspired palette, reusable card/badge styles, and responsive layout built with Tailwind utilities.
- **Static & Dynamic Pages:** `/about` page with custom SEO metadata, plus `/blog/[slug]` pages pre-rendered with `generateStaticParams`.
- **API Endpoint:** `GET /api/content` serving typed JSON blog posts.

---

## Up Next 🚀

- [ ] `/blog` page listing all posts fetched from the API
- [ ] User login & sessions with **Auth.js** 🔐
- [ ] Database setup with **Prisma** & **PostgreSQL**
- [ ] `/users` page, user profiles, and follow buttons 👋

---
