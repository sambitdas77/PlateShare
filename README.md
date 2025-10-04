# PlateShare Connect

A modern food sharing platform that connects restaurants, NGOs, and volunteers to reduce food waste and fight hunger in communities.

## Features

- 🍽️ **Food Donation Management**: Post and manage food donations with real-time availability
- 🗺️ **Interactive Maps**: Google Maps integration with GPS location services
- 👥 **User Profiles**: Complete profile management with editing capabilities
- 🏆 **Gamification**: Badge system and leaderboard to encourage participation
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🔐 **Secure Authentication**: Gmail/password-based authentication system

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Wouter** for routing
- **TanStack Query** for data fetching
- **Shadcn UI** components with Tailwind CSS
- **Google Maps API** for interactive maps
- **Zod** for form validation

### Backend
- **Node.js** with Express
- **Passport.js** for authentication
- **Drizzle ORM** with PostgreSQL
- **bcrypt** for password hashing
- **Express Session** for session management

## Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Google Maps API key

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd PlateShareConnect
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```env
# Database Configuration
DATABASE_URL=postgresql://username:password@host:port/database

# Session Configuration
SESSION_SECRET=your-session-secret-here

# Google Maps API Key
REACT_APP_GOOGLE_MAPS_API_KEY=your-google-maps-api-key-here

# Server Configuration
NODE_ENV=development
PORT=5000
```

### 3. Database Setup

1. Create a PostgreSQL database
2. Update the `DATABASE_URL` in your `.env` file
3. Run database migrations (if any)

### 4. Google Maps API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the following APIs:
   - Maps JavaScript API
   - Geocoding API
   - Places API
4. Create an API key and restrict it to your domain
5. Add the API key to your `.env` file

### 5. Run the Application

```bash
# Development mode
npm run dev

# Production mode
npm run build
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/user` - Get current user

### Food Posts
- `GET /api/food-posts` - Get all food posts
- `POST /api/food-posts` - Create new food post
- `GET /api/food-posts/:id` - Get specific food post
- `GET /api/my-posts` - Get user's food posts

### Reservations
- `POST /api/reservations` - Create reservation
- `GET /api/my-reservations` - Get user's reservations
- `PATCH /api/reservations/:id/status` - Update reservation status

### Profile
- `GET /api/profile` - Get user profile
- `PATCH /api/profile` - Update user profile

### Leaderboard
- `GET /api/leaderboard` - Get leaderboard data

## Project Structure

```
PlateShareConnect/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   │   ├── auth/       # Authentication components
│   │   │   ├── maps/       # Google Maps components
│   │   │   ├── profile/    # Profile management
│   │   │   └── ui/         # Shadcn UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utility libraries
│   │   ├── pages/          # Page components
│   │   └── main.tsx        # App entry point
├── server/                 # Express backend
│   ├── auth.ts            # Authentication logic
│   ├── db.ts              # Database connection
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   └── storage.ts         # Database operations
├── shared/                # Shared types and schemas
│   └── schema.ts          # Database schemas
└── package.json
```

## Key Features Implementation

### Google Maps Integration
- Interactive map with custom markers
- GPS location detection
- Address search and geocoding
- Location picker for food donations

### Profile Management
- Complete profile editing
- User type selection (Donor/NGO/Volunteer)
- Contact information management
- Badge and achievement tracking

### Authentication System
- Secure password-based authentication
- Session management
- Protected routes
- User registration and login

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.
