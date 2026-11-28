# GDG on Campus RVCE — Interface Unlocked

A retro-OS inspired student developer community web platform built for **GDG on Campus, RV College of Engineering (RVCE), Bengaluru** as part of the **Interface Unlocked** design & engineering challenge.

- **Live Deployment:** https://gdg-rvce-interface-unlocked-lemon.vercel.app/
- **GitHub Repository:** https://github.com/nethra-spec/gdg_rvce_interface_unlocked

---

## ✨ Key Features & Interactive Architecture

- **Retro OS Design System:** Crisp 2px borders, tactile offset shadows, Google's 4-colour palette (`#4285F4`, `#EA4335`, `#FBBC04`, `#34A853`), dark/light theme toggle, and responsive layouts across Home (`/`), Events (`/events`), and Team (`/team`).
- **Session Persona Quiz (`persona_setup.exe`):** Interactive 4-question developer archetype quiz (*Doodler*, *Wizard*, *Tinkerer*, *Alchemist*) generating a session-only demo student card with zero external tracking or database storage.
- **Post-Quiz Boot Splash (`boot_sequence.exe`):** Synchronized retro terminal boot loader that triggers immediately upon completing or skipping the welcome quiz.
- **Retro Campus Photobooth:** Interactive browser-based camera photobooth with retro GDG RVCE frames, stickers/filters, and instant local snapshot capture—processed 100% client-side with zero server uploads.
- **Tech-Mood Procedural Synth Radio (`lib/radio.ts`):** Built-in chiptune & synth radio powered entirely by the Web Audio API featuring 5 stations (auto-starting on *CH 01 // Boss Entrance*, plus *Deep Developer*, *8-Bit Gamer*, *Late-Night Hackathon*, and *Clean Focus*), a live 20-bar 4-colour frequency visualizer, and volume controls—zero copyrighted MP3s or external audio streams.
- **Kinetic Scroll Choreography (`KineticMotionAndAudio.tsx`):** Hardware-accelerated scroll-driven card glides, rotating section icons, 4-colour scroll progress ribbons across all pages, an interactive 3D-tilting pixel workstation with sparkle bursts, and an interactive Dino Runner header strip.

---

## 🛠️ Tech Stack & Open-Source Credits

- **Framework:** [Next.js](https://nextjs.org/) (App Router) & [React](https://react.dev/)
- **Language:** TypeScript
- **Styling:** Tailwind CSS & Custom CSS Keyframes
- **Icons:** [Lucide React](https://lucide.dev/)
- **Typography:** Google Fonts (Monospace & Geometric Sans-Serif)
- **Audio & Media APIs:** Native Web Audio API (Procedural Synthesis) & Browser MediaDevices API (Client-Side Photobooth)
- **Hosting:** Vercel

---

## 🚀 Running Locally

```bash
# 1. Clone the repository
git clone [https://github.com/nethra-spec/gdg_rvce_interface_unlocked.git](https://github.com/nethra-spec/gdg_rvce_interface_unlocked.git)
cd gdg_rvce_interface_unlocked

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
