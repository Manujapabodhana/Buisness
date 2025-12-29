# PrimeCode - Next.js 15 Futuristic Website

A high-end, future-tech software engineering company website built with Next.js 15, Tailwind CSS, and Framer Motion.

## 🚀 How to Run

1.  **Install dependencies:**
    ```bash
    npm install
    # or
    pnpm install
    # or
    yarn install
    ```

2.  **Start the development server:**
    ```bash
    npm run dev
    ```

3.  **Open the application:**
    Visit [http://localhost:3000](http://localhost:3000)

## 🛠 Tech Stack

-   **Framework:** Next.js 15 (App Router)
-   **Styling:** Tailwind CSS + Custom Neon Theme
-   **Animations:** Framer Motion (3D Tilt, Parallax)
-   **Icons:** Lucide React
-   **Theming:** next-themes (Dark Mode default)

## 🎨 Design System

-   **Neon Palette:** `neon-blue` (#00f3ff), `neon-purple` (#bc13fe), `neon-pink` (#ff00ff)
-   **Components:**
    -   `NeonCard`: Glow effects and rotating gradients.
    -   `TiltCard`: 3D mouse-follow interactions.
    -   `Hero`: Animated background blobs and grid overlay.

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # CSS Variables & Global Styles
│   ├── layout.tsx       # Root Layout + ThemeProvider
│   └── page.tsx         # Home Page (Demo)
├── components/
│   ├── ui/              # Base UI (Button, etc.)
│   ├── Hero.tsx         # Hero Section
│   ├── NeonCard.tsx     # Futuristic Card
│   ├── TiltCard.tsx     # 3D Tilt Wrapper
│   └── theme-provider.tsx
└── lib/
    └── utils.ts         # CN helper
```
