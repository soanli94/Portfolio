# Modern Developer Portfolio (Frontend Only)

A premium, responsive portfolio website built with React, Vite, and Tailwind CSS.

## Features
- **Modern UI**: Clean design with glassmorphism and smooth animations.
- **Responsive**: Fully optimized for mobile, tablet, and desktop.
- **Dark/Light Mode**: Full theme support with system preference detection.
- **Framer Motion**: Interactive animations for a premium feel.
- **Contact Form**: Interactive form with simulated submission.
- **Lucide Icons**: Beautiful, lightweight SVG icons.

## Tech Stack
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Getting Started

### 1. Installation
Navigate to the project directory and install dependencies:
```bash
npm install
```

### 2. Development
Run the development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build
To create a production-ready bundle:
```bash
npm run build
```

## Customization
- **Experience & Projects**: All data is located in the respective components in `src/components/`.
- **Styling**: Tailwind CSS configurations are in `tailwind.config.js`.
- **Contact**: To make the contact form functional with a real service (like Formspree or Netlify Forms), update the `handleSubmit` function in `src/components/Contact.jsx`.

## Deployment
This project is ready to be deployed to **Vercel**, **Netlify**, or **GitHub Pages**.
Just connect your repository and set the build command to `npm run build` and the output directory to `dist`.
