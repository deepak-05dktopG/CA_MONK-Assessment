# Blog Application - CA Monk Assessment

A modern, responsive blog application built with React, TypeScript, and Vite. This project demonstrates a clean architecture with feature-based folder structure, efficient state management using TanStack Query, and a polished UI.

## Features

- **Browse Blogs**: View a list of blog posts with filtering capabilities.
- **Read Blogs**: Detailed view of blog posts with rich content.
- **Create Blog**: specialized dialog to publish new content.
- **Responsive Design**: Fully responsive layout that works on desktop and mobile.
- **Modern UI**: Clean aesthetics with smooth transitions and loading states.
- **State Management**: Optimized data fetching and caching using TanStack Query.

## Tech Stack

- **Frontend Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **State Management**: TanStack Query (React Query)
- **Icons**: Lucide React
- **Routing**: Client-side component switching (Single Page Application)
- **Code Quality**: ESLint

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd ca_monk
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start the mock backend server
   ```bash
   npm run server
   ```
   This runs `json-server` on port 3001 to simulate the API.

4. Start the development server (in a new terminal)
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to the local URL (usually `http://localhost:5173`).

## Project Structure

```
src/
├── api/          # API integration and services
├── assets/       # Static assets
├── features/     # Feature-based modules (Blogs, etc.)
├── lib/          # Utility functions
├── App.tsx       # Main application component
└── main.tsx      # Entry point
```

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint
- `npm run server`: Start mock API server
