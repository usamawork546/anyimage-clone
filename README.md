# AnyImage Clone - Social Card Generator

Turn any image into a clickable social media card with custom links. Perfect for sharing on Facebook, Twitter, LinkedIn, and more!

## Features

- 🖼️ Upload any image and create social cards
- 🔗 Add custom destination URLs
- 📊 Track views and clicks
- 🎨 Beautiful, responsive UI
- 🔐 User authentication
- 📱 Mobile-friendly

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL (Neon)
- **ORM**: Prisma
- **Authentication**: NextAuth.js
- **Deployment**: Vercel

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- A GitHub account
- A Vercel account
- A Neon (PostgreSQL) account

### Step 1: Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd anyimage-clone

# Install dependencies
npm install
```

### Step 2: Setup Neon Database

1. Go to https://neon.tech and sign up
2. Create a new project
3. Copy your connection string (it looks like: `postgresql://username:password@host/database`)

### Step 3: Configure Environment Variables

1. Copy the example env file:
```bash
cp .env.example .env
```

2. Edit `.env` and add your values:
```env
DATABASE_URL="your-neon-connection-string"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="run: openssl rand -base64 32"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

To generate NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

### Step 4: Setup Database

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push
```

### Step 5: Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## Deployment to Vercel

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. Add environment variables in Vercel dashboard:
   - `DATABASE_URL` (your Neon connection string)
   - `NEXTAUTH_SECRET` (the secret you generated)
   - `NEXTAUTH_URL` (will be your Vercel domain like https://your-app.vercel.app)
   - `NEXT_PUBLIC_APP_URL` (same as NEXTAUTH_URL)

5. Click "Deploy"

### Step 3: Update Environment After First Deploy

After first deployment, update these in Vercel:
- `NEXTAUTH_URL=https://your-app.vercel.app`
- `NEXT_PUBLIC_APP_URL=https://your-app.vercel.app`

Then redeploy.

## Usage

1. **Sign Up**: Create an account at `/register`
2. **Login**: Login at `/login`
3. **Create Card**: Click "Create New Card" in dashboard
4. **Upload Image**: Drag and drop or click to select an image
5. **Add Details**: Enter title, description (optional), and target URL
6. **Share**: Copy the generated link and share on social media!

## Project Structure

```
anyimage-clone/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── api/              # API routes
│   │   ├── dashboard/        # Dashboard page
│   │   ├── login/           # Login page
│   │   ├── register/        # Register page
│   │   ├── [slug]/          # Dynamic social card redirect
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   ├── components/
│   │   ├── ui/              # UI components
│   │   ├── CreateCardModal.tsx
│   │   ├── DashboardClient.tsx
│   │   ├── SessionProvider.tsx
│   │   └── SocialCardItem.tsx
│   ├── lib/
│   │   ├── auth.ts          # NextAuth config
│   │   ├── prisma.ts        # Prisma client
│   │   └── utils.ts         # Utility functions
│   └── types/
│       └── next-auth.d.ts   # TypeScript definitions
├── .env.example
├── .gitignore
├── next.config.js
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## Database Schema

- **User**: User accounts
- **SocialCard**: Social media cards with image, link, and analytics
- **Session**: NextAuth sessions
- **Account**: OAuth accounts
- **VerificationToken**: Email verification

## API Routes

- `POST /api/auth/register` - Create new user
- `POST /api/auth/[...nextauth]` - NextAuth handlers
- `POST /api/cards` - Create new social card
- `DELETE /api/cards/[id]` - Delete social card
- `POST /api/track/[slug]` - Track clicks

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| DATABASE_URL | PostgreSQL connection string | postgresql://user:pass@host/db |
| NEXTAUTH_URL | App URL for auth | https://your-app.vercel.app |
| NEXTAUTH_SECRET | Secret for JWT | random-32-char-string |
| NEXT_PUBLIC_APP_URL | Public app URL | https://your-app.vercel.app |

## Troubleshooting

### Database Issues
```bash
# Reset database
npx prisma db push --force-reset

# View database in browser
npx prisma studio
```

### Build Errors
```bash
# Clear cache
rm -rf .next
npm run build
```

### Image Upload Issues
- Check file size (max 10MB)
- Supported formats: PNG, JPG, JPEG, GIF, WEBP

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
