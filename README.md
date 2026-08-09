# Journify. — Academic & Project Platform

![Journify Preview](./public/images/logo.jpeg)

**Journify** is a premier academic services platform designed for engineering students. It provides a striking, high-conversion landing page built with a custom **Neo-Brutalist** design system.

The platform showcases expertise in final year projects, research papers (IEEE & Scopus), and cybersecurity integrations.

## 🚀 Live Demo
*(Insert your Vercel/Netlify link here)*

## 🎨 Design System: Neo-Brutalist
The entire application adheres to a strict Neo-Brutalist aesthetic:
- **High Contrast**: Pure blacks (`#000000`) against stark whites (`#FFFFFF`).
- **Vibrant Accents**: Neon Pink (`#FF00E5`), Cyan (`#00E5FF`), and Yellow (`#FFE500`).
- **Hard Geometry**: Thick 4px borders (`brutal-border`) and sharp drop shadows (`brutal-shadow`) instead of rounded corners.
- **Typography**: Uppercase, heavy-weight fonts (Plus Jakarta Sans & JetBrains Mono) with extreme tracking.

## ⚙️ Tech Stack
- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite (Lightning fast HMR)
- **Styling**: Tailwind CSS v4 (with custom `@theme` configuration)
- **Animations**: Framer Motion & GSAP for scroll and micro-interactions
- **Routing**: React Router v7
- **Icons**: Lucide React

## 🔒 Cybersecurity & Authentication Module
The project includes a fully developed frontend authentication flow:
- **Login & Registration**: Neo-brutalist forms with a dynamic **Real-Time Password Strength Meter**.
- **Two-Factor Authentication (2FA)**: Dedicated OTP verification interface (`/verify-2fa`) with auto-focus and clipboard paste support.
- **Anti-Bot Protection**: Custom brutalist CAPTCHA implementation.
- **Trust Center**: A dedicated "Bank-Grade Security" section on the homepage highlighting End-to-End Encryption, DDoS Protection, and Turnitin Safety.

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Juvansan-codes/Journify.git
   cd Journify
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## 📂 Project Structure
- `/src/components` - Reusable UI elements (`Button`, `AuthLayout`, etc.)
- `/src/pages` - Main routing pages (`Home`, `Login`, `Register`, `Verify2FA`)
- `/src/sections` - Distinct sections of the landing page (`Hero`, `SecurityTrust`, `Stats`, etc.)
- `/src/animations` - Framer Motion & GSAP animation wrappers (`Reveal`, `Magnetic`)

## 👨‍💻 Developed By
- **Journify Technologies Team**
