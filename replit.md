# PlateShare - Food Waste Reduction Platform

## Overview

PlateShare is a food waste reduction platform that connects food donors (restaurants, events, individuals) with NGOs, volunteers, and community members who can pick up surplus food. The application uses a modern full-stack architecture with React frontend, Express.js backend, and PostgreSQL database to facilitate real-time food sharing, location-based matching, and community engagement through gamification features.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Radix UI components with shadcn/ui styling system
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Forms**: React Hook Form with Zod validation for robust form handling
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for type safety across the stack
- **API Design**: RESTful API with clear resource-based endpoints
- **Session Management**: Placeholder for proper session handling (currently uses mock sessions for development)
- **Password Security**: bcrypt for password hashing
- **Request Logging**: Custom middleware for API request/response logging

### Database Layer
- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database interactions
- **Schema Management**: Drizzle Kit for migrations and schema versioning
- **Connection**: Connection pooling with @neondatabase/serverless

### Core Data Models
- **Users**: Supports multiple user types (donors, NGOs, volunteers) with points-based gamification
- **Food Posts**: Comprehensive food listing system with categorization, location data, and availability tracking
- **Reservations**: Manages food pickup reservations with status tracking
- **Badges**: Gamification system for user engagement and recognition
- **Geolocation**: Latitude/longitude support for location-based food discovery

### Authentication & Authorization
- **Current State**: Mock authentication for development
- **Planned**: Proper session-based authentication with user role management
- **Security**: Password hashing with bcrypt, input validation with Zod schemas

### Real-time Features
- **Data Freshness**: Automatic data refreshing every 30 seconds for food posts
- **Optimistic Updates**: Client-side state updates with server synchronization
- **Error Handling**: Comprehensive error boundaries and user feedback

## External Dependencies

### Core Infrastructure
- **Database Hosting**: Neon PostgreSQL serverless database
- **Session Storage**: connect-pg-simple for PostgreSQL session management (configured but not actively used)

### UI and Styling
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts integration (DM Sans, Fira Code, Geist Mono, Architects Daughter)
- **Styling**: Tailwind CSS with PostCSS processing

### Development Tools
- **TypeScript**: Full stack type safety
- **Replit Integration**: Vite plugin for Replit-specific development features
- **Build Tools**: ESBuild for server bundling, Vite for client building

### Data Validation
- **Zod**: Schema validation for forms and API endpoints
- **Drizzle Zod**: Integration between Drizzle schemas and Zod validation

### Geolocation Services
- **Current**: Basic latitude/longitude storage in database
- **Future**: Integration with mapping services for enhanced location features

The application is designed as a progressive web app that can scale from local community use to city-wide food waste reduction initiatives, with a focus on real-time coordination and community engagement.