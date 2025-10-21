# Overview

This is a **Salt Security Red Team Attack Simulator** - a cybersecurity dashboard application designed for simulating and visualizing API security attacks. The platform allows security professionals to execute attack personas (like Rogue AI Agent, Support Contractor, Cart Jacker, etc.) against API endpoints and monitor the results in real-time through a military-grade, mission-control style interface.

The application enables red team testing by providing:
- Pre-configured attack patterns based on OWASP API Security Top 10 (BOLA, Broken Authentication, Mass Assignment, etc.)
- Multiple attack personas with different behavioral patterns and pacing
- Real-time execution monitoring and result visualization
- Attack configuration and customization capabilities

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework**: React 19 with TypeScript, using Vite as the build tool and development server.

**Routing Strategy**: The application uses Wouter for client-side routing in the main app (`client/` directory) and TanStack Router for a separate console application (`console/` directory). The dual-directory structure suggests a separation between the attack simulator interface and a management console.

**Styling Approach**: Tailwind CSS 4.0 with a custom dark theme inspired by military/CIA-style dashboards. The design system uses:
- Dark mode as the primary theme with navy-black backgrounds
- Custom color palette for threat levels (cyber-blue, cyber-green, cyber-amber, cyber-red)
- shadcn/ui component library with "new-york" style variant
- Custom "Brackets" component for military aesthetic corner brackets on UI cards

**Component Architecture**: Modular component structure with:
- UI primitives in `client/src/components/ui/` (shadcn/ui components)
- Feature components for attack simulation (`AttackSelector`, `PersonaCard`, `RequestRunner`, `ExecutionDisplay`, `MetricCard`)
- Example components for development/showcase purposes

**State Management**: React Query (TanStack Query) for server state management with custom query client configuration. Component-level state uses React hooks.

## Backend Architecture

**Server Framework**: Express.js with TypeScript running in development mode via tsx.

**API Structure**: RESTful API design with routes prefixed with `/api`. The backend is minimally implemented in the current state - the `registerRoutes` function in `server/routes.ts` is a placeholder awaiting route definitions.

**Data Storage**: 
- Primary storage uses an in-memory implementation (`MemStorage` class) with a defined interface (`IStorage`)
- Storage interface includes CRUD operations for users
- Designed to be swapped with database implementation (Drizzle ORM configured for PostgreSQL)

**Authentication Strategy**: The schema defines a users table with username/password fields. Authentication implementation is not yet present but storage layer is prepared.

## Data Storage Solutions

**ORM**: Drizzle ORM configured for PostgreSQL with:
- Schema definition in `shared/schema.ts`
- Migration output directory: `./migrations`
- Zod validation schemas for type-safe inserts

**Current Implementation**: In-memory storage using JavaScript Maps for development/testing purposes. The `MemStorage` class provides:
- User retrieval by ID and username
- User creation with UUID generation

**Production Database**: PostgreSQL (configured but not actively used - requires `DATABASE_URL` environment variable)

## External Dependencies

**Third-Party UI Libraries**:
- Radix UI primitives for accessible components (dialog, dropdown, accordion, etc.)
- Lucide React for iconography
- React Icons for additional icon sets
- shadcn/ui component system

**Development Tools**:
- Vite for frontend build and dev server
- tsx for running TypeScript directly in Node.js
- Vitest for testing (configured in console app)
- TanStack Router with file-based routing and SSR capabilities

**Attack Simulation Data**: 
- Postman collection (`API Attacks.postman_collection`) containing pre-configured attack patterns
- Attack definitions include BOLA (Broken Object Level Authorization), Broken Authentication, and business logic abuse scenarios
- Persona definitions with behavioral patterns (200-300ms pacing for IDOR, 1-3s for human-like behavior, etc.)

**Styling Dependencies**:
- Tailwind CSS with custom configuration
- Custom fonts: Inter (primary UI), JetBrains Mono (code/technical), Rajdhani (metrics)
- Class Variance Authority (CVA) for component variant management

**External Services**: Currently none - the application is self-contained. The `ConfigPanel` component suggests future integration with an "orchestrator" backend service for attack execution (configurable URL, defaulting to `http://localhost:3000`).

**Notable Architecture Decisions**:
- Dual-app structure: Main attack simulator (`client/`) and separate console app (`console/`) with TanStack Start for potential SSR capabilities
- Shared types in `shared/` directory for attack definitions and data schemas
- Separation of concerns: UI components are decoupled from attack execution logic
- Mock execution results for development (simulated delays and responses)
- Path aliases configured for clean imports (`@/`, `@shared`, `@assets`)