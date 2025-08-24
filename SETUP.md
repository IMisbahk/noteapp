# Setup Guide

This guide will walk you through setting up the Note Taking App on your local machine.

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database (Neon recommended for easy setup)
- Git (optional, for version control)

## Step 1: Environment Setup

1. **Copy the `.env` file** and fill in your values:

```bash
cp .env.example .env
```

2. **Edit the `.env` file** with your actual values:

```env
# Database - Get this from Neon or your PostgreSQL provider
DATABASE_URL="postgresql://username:password@host:port/database"

# JWT Secret - Generate a random string (at least 32 characters)
JWT_SECRET="your-super-secret-jwt-key-here-make-it-long-and-random"

# Neon Database (if using Neon)
NEON_DATABASE_URL="postgresql://username:password@host:port/database"
```

## Step 2: Database Setup

### Option A: Using Neon (Recommended for beginners)

1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new project
3. Copy the connection string from your project dashboard
4. Paste it into your `.env` file as `DATABASE_URL`

### Option B: Using Local PostgreSQL

1. Install PostgreSQL on your machine
2. Create a new database
3. Update the `DATABASE_URL` in your `.env` file

## Step 3: Install Dependencies

```bash
npm install
```

## Step 4: Database Migration

```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate
```

## Step 5: Start Development Server

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

## Step 6: Create Your First Account

1. Open the app in your browser
2. Click "Sign up" to create a new account
3. Fill in your details and create the account
4. You'll be redirected to the login page
5. Log in with your credentials

## Troubleshooting

### Database Connection Issues

- Verify your `DATABASE_URL` is correct
- Check if your database is accessible from your IP
- Ensure the database exists and is running

### JWT Secret Issues

- Make sure `JWT_SECRET` is not empty
- Use a strong, random string (at least 32 characters)
- Don't share or commit your JWT secret

### Prisma Issues

```bash
# Reset Prisma if needed
npx prisma migrate reset
npx prisma generate
npx prisma migrate dev --name init
```

### Port Already in Use

If port 3000 is busy, you can use a different port:

```bash
npm run dev -- -p 3001
```

## Next Steps

Once the app is running:

1. **Create some notes** to test the functionality
2. **Invite friends** to test the sharing feature
3. **Explore the API** using tools like Postman or Insomnia
4. **Customize the UI** by modifying the components

## Deployment

When you're ready to deploy:

1. **Push to GitHub** (if using version control)
2. **Deploy to Vercel** (recommended for Next.js apps)
3. **Set environment variables** in your deployment platform
4. **Update database connection** for production

## Support

If you encounter issues:

1. Check the [README.md](README.md) for more details
2. Review the console logs for error messages
3. Ensure all environment variables are set correctly
4. Verify your database connection is working

## Useful Commands

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run start           # Start production server

# Database
npm run db:generate     # Generate Prisma client
npm run db:migrate      # Run migrations
npm run db:studio       # Open Prisma Studio
npm run db:push         # Push schema changes
npm run db:seed         # Seed database

# Linting
npm run lint            # Run ESLint
```
