# Complete Digital Toolkit

## Overview

This is a comprehensive full-stack web application that provides professional-grade financial calculators, utility converters, and advanced image editing tools. Built with React on the frontend and Express.js on the backend, the application offers accurate calculations with detailed breakdowns, unit conversions, file conversion tools, canvas-based image editing capabilities, and a mobile-friendly responsive interface.

## Recent Changes

- **January 2025**: Added comprehensive Image Editor with crop, resize, and compress capabilities
- **January 2025**: Updated branding to "Complete Digital Toolkit" to reflect full suite of tools
- **January 2025**: Reorganized homepage layout to showcase calculators, converters, and image tools
- **December 2024**: Added Unit Converter supporting length, weight, and currency conversions
- **December 2024**: Added File Converter for PDF to Word and image format conversions

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: React Query (TanStack Query) for server state management
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Form Management**: React Hook Form with Zod validation
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL support
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **Development**: Hot module replacement via Vite middleware integration
- **Data Storage**: In-memory storage implementation with interface for easy migration to database

### Database Design
- **Schema Management**: Drizzle with migrations stored in `./migrations`
- **User Schema**: Basic user table with UUID primary keys, username, and password fields
- **Validation**: Drizzle-Zod integration for runtime type safety

### Component Structure
- **Layout Components**: Header and Footer components for consistent branding
- **Calculator Components**: Three specialized calculator components (EMI, GST, Loan)
- **Converter Components**: Unit converter (length, weight, currency) and file converter (PDF/image)
- **Image Editor Components**: Advanced image editing tools including cropper, resizer, and compressor
- **UI Components**: Comprehensive Shadcn/ui component library with consistent design system  
- **Utility Functions**: Financial calculation utilities, conversion utilities, and canvas-based image processing functions with proper error handling

### Development Workflow
- **Monorepo Structure**: Client, server, and shared code in organized directories
- **Path Aliases**: TypeScript path mapping for clean imports
- **Type Safety**: Shared TypeScript types between client and server
- **Hot Reloading**: Development server with automatic reload for both client and server changes

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Neon PostgreSQL serverless database driver
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Form state management with validation
- **zod**: Runtime type validation and schema definition

### UI and Styling
- **@radix-ui/***: Accessible UI component primitives (20+ components)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant API for components
- **lucide-react**: Consistent icon library

### Development Tools
- **vite**: Fast build tool and development server
- **tsx**: TypeScript execution environment
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling

### Session Management
- **express-session**: Session middleware for Express
- **connect-pg-simple**: PostgreSQL session store

The application is designed to be deployed on Replit with PostgreSQL database provisioning, featuring a clean separation of concerns between client and server code while maintaining type safety throughout the stack.