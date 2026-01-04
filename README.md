# MITMaker_NGEX_Template

A modern Next.js-based consulting website template built with TypeScript, React, and Tailwind CSS. This project demonstrates a professional technology consulting firm website with responsive design, interactive components, and a clean architecture.

## Project Overview

This is a full-stack web application showcasing:
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **React** components with client-side interactivity
- Responsive design for mobile and desktop

## Features

- **Homepage** with hero section, services showcase, testimonials, and case studies
- **Service Pages** (e.g., AI Solutions) with detailed information
- **Reusable Components**: Header, Footer, and Popover
- **Responsive Navigation** with mobile hamburger menu
- **Custom Animations** and hover effects
- **Modern UI/UX** with professional design

## Project Structure

```
MITMaker_NGEX_Template/
├── src/
│   └── app/
│       ├── components/      # Reusable React components
│       │   ├── Header.tsx   # Navigation header with popover menus
│       │   ├── Footer.tsx  # Site footer
│       │   └── Popover.tsx # Custom popover component
│       ├── services/        # Service pages
│       │   └── ai/
│       │       └── page.tsx # AI services page
│       ├── layout.tsx       # Root layout
│       ├── page.tsx         # Homepage
│       └── globals.css      # Global styles and animations
├── public/                  # Static assets
│   ├── icons/              # Icon images
│   └── logos/              # Logo files
├── package.json            # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── next.config.mjs        # Next.js configuration
└── postcss.config.mjs     # PostCSS configuration
```

## Key Components

### Header Component
- Fixed navigation bar with logo and menu items
- Popover menus for Resources and Solutions
- Mobile-responsive hamburger menu
- Dynamic background styling

### Footer Component
- Links to resources and solutions
- Contact button
- Company branding

### Popover Component
- Custom React component for dropdown menus
- Supports hover and click triggers
- Click-outside detection for closing

### Homepage
- Hero section with call-to-action
- Services grid with hover effects
- Customer testimonials section
- Case studies showcase

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd MITMaker_NGEX_Template
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 14.2.15** - React framework with App Router
- **React 18** - UI library
- **TypeScript 5** - Type-safe JavaScript
- **Tailwind CSS 3.4.1** - Utility-first CSS framework
- **PostCSS** - CSS processing

## Code Highlights

- **Type-safe components** with TypeScript interfaces
- **Client-side interactivity** with React hooks (useState, useEffect, useRef)
- **Custom CSS animations** for fade-in effects and underline animations
- **Responsive design** using Tailwind's responsive utilities
- **Component composition** with reusable Header, Footer, and Popover components
- **Clean architecture** with organized folder structure

## Development Notes

This project was built as a consulting website template, demonstrating modern web development practices including:
- Component-based architecture
- Type safety with TypeScript
- Responsive design patterns
- Custom React hooks and components
- Modern CSS with Tailwind utilities

---

Built with ❤️ for MIT Maker Portfolio

