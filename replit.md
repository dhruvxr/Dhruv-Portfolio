# Overview

This is a modern full-stack personal portfolio website for Dhruv Pabbi, a Software Development student. The application is built with React on the frontend and Express.js on the backend, featuring a sleek dark theme design with smooth animations and a comprehensive contact form system. The portfolio showcases personal projects, professional experience, skills, and provides an interactive way for visitors to get in touch.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend uses **React 18** with **TypeScript** in a single-page application (SPA) architecture. The component structure follows a modular design pattern with clearly separated sections for different portfolio content areas (Hero, About, Projects, Experience, Skills, Resume, Contact, Footer).

**UI Framework**: Built on top of **shadcn/ui** component library with **Radix UI** primitives, providing accessible and customizable components. The design system uses **Tailwind CSS** for styling with a comprehensive dark theme implementation and custom CSS variables for consistent theming.

**State Management**: Uses **TanStack React Query** (v5) for server state management, caching, and API communication. Form state is handled by **React Hook Form** with **Zod** validation schemas for type-safe form handling.

**Routing**: Implements client-side routing with **Wouter**, a lightweight routing library. The application currently has a simple route structure with a main home page and a 404 fallback.

**Animation**: Leverages **Framer Motion** for smooth scroll animations, page transitions, and interactive elements throughout the portfolio sections.

## Backend Architecture

The backend follows a **RESTful API** architecture built with **Express.js** and **TypeScript**. The server implements a clean separation of concerns with dedicated modules for routing, storage, and server configuration.

**API Design**: Uses a simple REST API pattern with endpoints for contact form submissions (`POST /api/contact`) and retrieval (`GET /api/contact`). Request validation is handled through Zod schemas shared between frontend and backend.

**Storage Strategy**: Currently implements an in-memory storage system (`MemStorage`) that can be easily swapped for a database implementation. The storage interface defines CRUD operations for users and contact form submissions.

**Error Handling**: Implements centralized error handling middleware that catches and formats errors consistently across all endpoints.

## Data Storage Solutions

**Database Schema**: Uses **Drizzle ORM** with **PostgreSQL** for type-safe database operations. The schema defines two main tables: `users` (for potential authentication) and `contact_forms` (for storing portfolio contact submissions).

**Validation**: Implements robust validation using **Zod** schemas that are shared between the database layer, API layer, and frontend forms, ensuring type consistency across the full stack.

**Current Implementation**: The application currently uses in-memory storage but is architected to easily transition to PostgreSQL when needed.

## Authentication and Authorization

The codebase includes user schema definitions and basic authentication infrastructure, though authentication is not currently implemented in the active portfolio functionality. The system is prepared for future authentication features with user management capabilities.

## External Dependencies

**UI Components**: Heavy reliance on **Radix UI** components for accessibility-first UI primitives, wrapped by **shadcn/ui** for consistent styling and behavior.

**Database**: **Neon Database** serverless PostgreSQL integration configured through **Drizzle ORM** for future database operations.

**Development Tools**: **Vite** for fast development builds and hot module replacement. **ESBuild** for production bundling. **TypeScript** for type safety across the entire stack.

**Styling**: **Tailwind CSS** with **PostCSS** and **Autoprefixer** for cross-browser CSS processing. Custom CSS variables system for theme management.

**Form Handling**: **React Hook Form** with **Hookform Resolvers** for form state management and validation integration.

**Animation**: **Framer Motion** for declarative animations and transitions throughout the user interface.

**Development Environment**: Configured for **Replit** deployment with specific Vite plugins for development tooling and error handling.