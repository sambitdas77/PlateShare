# Environment Setup

To run the PlateShare application, you need to set up environment variables. Here are the steps:

## 1. Create a .env file

Create a `.env` file in the root directory with the following content:

```env
# Database Configuration
# Option 1: Use Neon (recommended for development)
# Sign up at https://console.neon.tech/ and get your connection string
DATABASE_URL=postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/plateshare?sslmode=require

# Option 2: Use local PostgreSQL
# DATABASE_URL=postgresql://username:password@localhost:5432/plateshare

# Session Secret (generate a random string)
SESSION_SECRET=your-super-secret-session-key-change-this-in-production

# Environment
NODE_ENV=development
```

## 2. Database Setup Options

### Option A: Use Neon (Recommended)
1. Go to https://console.neon.tech/
2. Sign up for a free account
3. Create a new project
4. Copy the connection string and paste it as your DATABASE_URL

### Option B: Use Local PostgreSQL
1. Install PostgreSQL on your machine
2. Create a database named "plateshare"
3. Update the DATABASE_URL with your local credentials

## 3. Run the Application

After setting up the .env file:

```bash
# Install dependencies (if not already done)
npm install

# Push database schema
npm run db:push

# Start the development server
npm run dev
```

## 4. Access the Application

Once running, you can access:
- Main app: http://localhost:5000
- Auth test page: http://localhost:5000/auth-test

## 5. Test Authentication

1. Go to the landing page
2. Click "Join PlateShare" to register a new account
3. Or click "Login" in the header to sign in
4. Visit /auth-test to see your authentication status


