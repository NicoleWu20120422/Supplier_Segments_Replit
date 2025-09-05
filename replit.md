# Supplier Segmentation System

## Overview

This is a full-stack web application for supplier segmentation and management, built on the Kraljic Matrix framework. The system enables organizations to categorize suppliers into strategic quadrants (Strategic, Leverage, Bottleneck, Non-Critical) based on profit impact and supply risk, providing comprehensive supplier analytics, risk monitoring, and performance tracking capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and developer experience
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management with built-in caching, background updates, and optimistic updates
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js for REST API endpoints
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Validation**: Zod schemas shared between frontend and backend for consistent data validation
- **Development**: In-memory storage fallback for development/testing scenarios

### Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon serverless database
- **ORM**: Drizzle ORM with migrations support for schema management
- **Schema Design**: Two main entities:
  - `suppliers`: Core supplier information with quadrant positioning, risk scores, performance metrics, ESG ratings, and matrix coordinates
  - `alerts`: Risk and compliance alerts linked to suppliers with severity levels and read status
- **Data Types**: Decimal precision for financial data, JSONB for flexible nested data structures (contact info, matrix positions)

### Authentication and Authorization
- Currently uses session-based architecture (no explicit authentication implemented in codebase)
- Session management configured with connect-pg-simple for PostgreSQL session storage
- Prepared for future authentication integration with existing session infrastructure

### External Dependencies
- **UI Components**: Radix UI primitives for accessible, unstyled components
- **Database**: @neondatabase/serverless for PostgreSQL connectivity
- **Validation**: Zod for runtime type checking and schema validation
- **Form Handling**: React Hook Form with @hookform/resolvers for Zod integration
- **Charts**: Recharts for data visualization (configured but not actively used)
- **Development**: Replit-specific plugins for development environment integration

### Key Design Patterns
- **Monorepo Structure**: Single repository with client/, server/, and shared/ directories for code organization
- **Type Safety**: End-to-end TypeScript with shared schemas between frontend and backend
- **Component Composition**: Shadcn/ui pattern with customizable, composable UI components
- **Server-Client Communication**: REST API with standardized error handling and response formats
- **Data Fetching**: React Query for declarative data fetching with automatic caching and synchronization
- **Form Architecture**: Controlled components with schema validation and optimistic updates

The architecture prioritizes developer experience, type safety, and maintainability while providing a scalable foundation for supplier management functionality.