# SAHIL VISHWAS — Interactive 3D Portfolio

A modern, responsive developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Three.js / React Three Fiber**, **Tailwind CSS**, and **Firebase** (Authentication & Cloud Firestore).

## Key Features

- **Interactive 3D Hero & Skill Matrix:** Real-time mouse-reactive 3D sculpture and interactive skill category nodes powered by Three.js and React Three Fiber, with WebGL error boundaries for mobile fallback.
- **Responsive Multi-Device Design:** Fluid typography and adaptive layouts across desktop, laptop, tablet, and mobile viewports.
- **Private Admin Console (`/sahil-console-26`):** Protected by Firebase Authentication and HMAC-signed `HttpOnly` session cookies with rate-limited login attempts. Supports managing projects (with photo uploads or image URLs), courses, skills, achievements, and contact links.
- **SAHIL AI Assistant:** Floating streaming chat assistant grounded in live portfolio data from Cloud Firestore, with optional Gemini/OpenAI integration and a zero-key local fallback mode.
- **Security First:** Strict Firestore security rules (`allow read, write: if false;` for direct client access), server-side validation, and sanitized URLs.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling & Motion:** Tailwind CSS, GSAP, Framer Motion
- **3D Graphics:** Three.js, React Three Fiber
- **Backend & Database:** Firebase Authentication, Cloud Firestore, Next.js API Routes
