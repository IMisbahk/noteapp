# Note Taking App

A modern, full-stack note-taking application built with Next.js, featuring user authentication, note creation, editing, and sharing capabilities.

## Features

- 🔐 **User Authentication**: Secure registration and login with JWT tokens
- 📝 **Note Management**: Create, read, update, and delete notes
- 👥 **Note Sharing**: Share notes with other users
- 🌐 **Public Notes**: Option to make notes publicly accessible
- 🎨 **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- 🚀 **Full-Stack**: Next.js API routes with PostgreSQL database
- 📱 **Responsive Design**: Works seamlessly on all devices

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui
- **Backend**: Next.js API routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with bcrypt for password hashing
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ 
- PostgreSQL database (Neon recommended)
- npm or yarn package manager

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd note-taking-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory and add the following variables:

```env
# Database
DATABASE_URL="your-postgresql-connection-string"

# JWT
JWT_SECRET="your-super-secret-jwt-key"

# Next Auth (if needed later)
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"

# Neon Database (PostgreSQL)
NEON_DATABASE_URL="your-neon-database-url"
```

**Important**: Replace the placeholder values with your actual configuration:
- `DATABASE_URL`: Your PostgreSQL connection string
- `JWT_SECRET`: A strong, random string for JWT token signing
- `NEON_DATABASE_URL`: Your Neon database connection string

### 4. Set up the database

```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# (Optional) Seed the database with sample data
npx prisma db seed
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Database Schema

The application uses three main models:

- **User**: Stores user account information
- **Note**: Contains note content and metadata
- **SharedNote**: Manages note sharing relationships

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Notes
- `GET /api/notes` - Get all notes for authenticated user
- `POST /api/notes` - Create a new note
- `GET /api/notes/[id]` - Get a specific note
- `PUT /api/notes/[id]` - Update a note
- `DELETE /api/notes/[id]` - Delete a note

### Sharing
- `POST /api/notes/[id]/share` - Share a note with another user
- `DELETE /api/notes/[id]/share` - Remove sharing with a user

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/              # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   └── notes/        # Note management endpoints
│   ├── auth/             # Authentication page
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── CreateNote.tsx    # Note creation form
│   ├── Dashboard.tsx     # Main dashboard
│   ├── LoginForm.tsx     # Login form
│   ├── NoteEditor.tsx    # Note editing form
│   ├── NoteList.tsx      # Notes list display
│   ├── NoteViewer.tsx    # Note viewing component
│   └── RegisterForm.tsx  # Registration form
├── contexts/              # React contexts
│   └── AuthContext.tsx   # Authentication context
└── lib/                   # Utility functions
    ├── auth.ts           # Authentication utilities
    └── db.ts             # Database utilities
```

## Usage

1. **Register/Login**: Create an account or sign in with existing credentials
2. **Create Notes**: Use the "Create Note" button to add new notes
3. **View Notes**: Browse your notes in the main dashboard
4. **Edit Notes**: Click the edit button to modify existing notes
5. **Share Notes**: Share notes with other users by username
6. **Public Notes**: Toggle notes to be publicly accessible

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions:
1. Check the [Issues](https://github.com/yourusername/note-taking-app/issues) page
2. Create a new issue with detailed information
3. Contact the maintainers

## Roadmap

- [ ] Real-time collaboration
- [ ] Rich text editor
- [ ] File attachments
- [ ] Note categories and tags
- [ ] Search functionality
- [ ] Mobile app
- [ ] API rate limiting
- [ ] User profiles and avatars
