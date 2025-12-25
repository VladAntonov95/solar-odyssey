# Solar System Odyssey 🌌

A cinematic, scroll-driven journey through the solar system built with **React**, **GSAP**, and **Tailwind CSS**. This project demonstrates advanced scroll interactions, performance optimization for media-heavy applications, and component-based animation architecture.

## ✨ Features

- **Immersive Scroll Experience**: Replaced standard scrolling with a deep-space "fly-through" feel using **Lenis** for smooth inertia and **GSAP ScrollTrigger** for precise sequencing.
- **Cinematic Transitions**: Planets don't just scroll up; they zoom in from the depths of space (`scale: 0` → `scale: 1`) and fly past the viewer (`scale: 5`, `x: -800`) to simulate 3D movement.
- **Exploration Mode**: Interactive modal with detailed planet info, Wikipedia/YouTube integration, and high-quality visuals.
- **Warp Speed Return**: A programmatic scroll feature to warp back to the start of the journey.

## 🛠 Tech Stack

- **Core**: React 18, Vite
- **Animation**: GSAP (Timeline, ScrollTrigger)
- **Styling**: Tailwind CSS
- **Smooth Scroll**: @studio-freight/lenis

## 🚀 Getting Started

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```

## 🏗 Architecture & Design Decisions

_Key engineering decisions made during development to ensure performance and maintainability._

### 1. Component Separation (`IntroSection` vs `PlanetSection`)

Usage of a monolithic loop was avoided. The **Sun (Intro)** requires specific logic (star background zoom, title reveal) different from the rest of the planets.

- **IntroSection**: Handles the initial "Solar System" style zoom and background video management.
- **PlanetSection**: Reusable component for Mercury, Venus, etc., focusing on the "fly-from-depth" animation.
- **Benefit**: Isolates GSAP contexts (`gsap.context`), preventing animation conflicts and memory leaks.

### 2. The "Fly-Through" Illusion (Parallax)

Standard web scrolling moves elements vertically. To simulate space travel:

- Sections are **pinned** (`pin: true`) using ScrollTrigger.
- Scroll progress controls **Scale** and **Opacity** instead of `translateY`.
- **Exit Animation**: Planets are animated to `x: -800` and `scale: 4` at the end of their lifecycle to simulate flying _past_ the object, rather than scrolling away from it.

### 3. FOUC Prevention

Heavy video assets can cause a "Flash of Unstyled Content".

- **Solution**: Videos are set to `opacity-0` via CSS. GSAP handles the initial reveal (`to: opacity 1`). This ensures animations only start when JS is ready and prevents visual glitches.

### 4. Data-Driven Architecture

All planet data (videos, descriptions, links) is decoupled into `src/data/planets.js`. This allows for easy content updates or fetching data from an API without modifying the visualization logic.

---

## 🎨 Credits

- **Concept & Code**: Vlad
- **Assets**: NASA / Wikipedia / Stock Footage / National Geographic /

---
