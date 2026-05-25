# PJ Block Navigation System

An Innovation and Design Thinking (IDT) Academic Project designed to help freshers and event visitors navigate the new campus building, the "PJ Block".

## 🎯 Overview

Freshers and visitors often face confusion navigating the complex floor layouts, classrooms, labs, and seminar halls inside the PJ Block. This web application provides a clean, single-page interactive portal to simplify indoor campus navigation.

Built strictly following the **Design Thinking** process (Empathize → Define → Ideate → Prototype → Test), the codebase focuses on modularity, simplicity, and premium aesthetics over unnecessarily complex dynamic pathfinding APIs.

## 🏗️ Architecture

The codebase is organized into specific modular components to make evaluation, testing, and screenshots intuitive:

- `/src/frontend` - Interactive UI, floor selection tabs, and destination search dropdowns.
- `/src/maps` - Flexible floor map container wrappers for visual layout representation.
- `/src/backend` - Static routing logic and path mapping arrays.

## 🛠️ Tech Stack

- **React.js** (via Vite)
- **Tailwind CSS v4** (for modern, responsive utility-first styling)
- **Lucide React** (for premium, crisp iconography)

## 🚀 Getting Started

To run this project locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/lochangowda10/IDT-PJ-BLOCK-NAVIGATION.git
   ```
2. Navigate into the directory and install dependencies:
   ```bash
   cd IDT-PJ-BLOCK-NAVIGATION
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🌐 Deployment

This project is optimized for direct deployment to **Vercel**. 
Simply link your GitHub repository in the Vercel dashboard. Vercel will automatically detect the Vite build settings (`npm run build`).
