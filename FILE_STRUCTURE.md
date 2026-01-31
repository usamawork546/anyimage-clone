# 📁 Project File Structure

## Complete File Tree

```
anyimage-clone/
│
├── 📄 Configuration Files
│   ├── .env.example              # Environment variables template
│   ├── .gitignore               # Git ignore rules
│   ├── next.config.js           # Next.js configuration
│   ├── package.json             # Dependencies & scripts
│   ├── postcss.config.js        # PostCSS config
│   ├── tailwind.config.js       # Tailwind CSS config
│   └── tsconfig.json            # TypeScript config
│
├── 📚 Documentation
│   ├── README.md                # English documentation
│   ├── SETUP_GUIDE_URDU.md      # Urdu setup guide
│   ├── DEPLOYMENT_CHECKLIST.md  # Deployment steps
│   └── QUICKSTART.md            # Quick start guide
│
├── 🗄️ Database
│   └── prisma/
│       └── schema.prisma        # Database schema
│
└── 💻 Source Code (src/)
    │
    ├── app/                     # Next.js App Router
    │   ├── layout.tsx           # Root layout
    │   ├── page.tsx             # Homepage
    │   ├── globals.css          # Global styles
    │   │
    │   ├── login/               # Login page
    │   │   └── page.tsx
    │   │
    │   ├── register/            # Register page
    │   │   └── page.tsx
    │   │
    │   ├── dashboard/           # Dashboard page
    │   │   └── page.tsx
    │   │
    │   ├── [slug]/              # Dynamic social card
    │   │   └── page.tsx         # Redirect page
    │   │
    │   └── api/                 # API Routes
    │       ├── auth/
    │       │   ├── [...nextauth]/
    │       │   │   └── route.ts # NextAuth handler
    │       │   └── register/
    │       │       └── route.ts # Register API
    │       │
    │       ├── cards/
    │       │   ├── route.ts     # Create card API
    │       │   └── [id]/
    │       │       └── route.ts # Delete card API
    │       │
    │       └── track/
    │           └── [slug]/
    │               └── route.ts # Click tracking
    │
    ├── components/              # React Components
    │   ├── ui/                  # UI Components
    │   │   ├── button.tsx       # Button component
    │   │   ├── card.tsx         # Card component
    │   │   └── input.tsx        # Input component
    │   │
    │   ├── CreateCardModal.tsx  # Card creation modal
    │   ├── DashboardClient.tsx  # Dashboard client
    │   ├── SessionProvider.tsx  # Auth provider
    │   └── SocialCardItem.tsx   # Card display item
    │
    ├── lib/                     # Utilities
    │   ├── auth.ts              # NextAuth config
    │   ├── prisma.ts            # Prisma client
    │   └── utils.ts             # Helper functions
    │
    └── types/                   # TypeScript Types
        └── next-auth.d.ts       # NextAuth types
```

---

## 📄 File Details

### Configuration Files (Root Level)

#### `.env.example`
Environment variables template. Copy to `.env` for local dev.

#### `.gitignore`
Specifies files Git should ignore:
- node_modules
- .env files
- build outputs

#### `next.config.js`
Next.js configuration:
- Image optimization
- Server actions settings

#### `package.json`
Project metadata and dependencies:
- Next.js, React, TypeScript
- Prisma, NextAuth
- UI libraries (Radix, Tailwind)
- Sharp for image processing

#### `tailwind.config.js`
Tailwind CSS configuration:
- Custom colors
- Theme extensions
- Plugins

#### `tsconfig.json`
TypeScript compiler options:
- Path aliases (@/*)
- Module resolution
- Type checking rules

---

### Documentation Files

#### `README.md` (English)
Complete English documentation with:
- Features overview
- Tech stack
- Setup instructions
- API documentation

#### `SETUP_GUIDE_URDU.md` (اردو)
Complete Urdu guide with:
- Step-by-step setup
- Troubleshooting
- Testing guide

#### `DEPLOYMENT_CHECKLIST.md`
Detailed deployment checklist:
- Pre-deployment steps
- Vercel setup
- Post-deployment config
- Testing checklist

#### `QUICKSTART.md`
5-minute quick start guide in Roman Urdu.

---

### Database (`prisma/`)

#### `schema.prisma`
Database schema defining:
- **User**: User accounts (id, email, password)
- **SocialCard**: Cards (title, image, targetUrl, slug)
- **Session**: Auth sessions
- **Account**: OAuth accounts
- **VerificationToken**: Email verification

---

### Source Code (`src/`)

#### App Router (`app/`)

**Layout & Pages:**
- `layout.tsx`: Root layout with providers
- `page.tsx`: Landing page with features
- `globals.css`: Global CSS with Tailwind

**Authentication Pages:**
- `login/page.tsx`: Login form
- `register/page.tsx`: Registration form

**Dashboard:**
- `dashboard/page.tsx`: User dashboard

**Dynamic Routes:**
- `[slug]/page.tsx`: Social card redirect with meta tags

**API Routes:**
- `api/auth/[...nextauth]/route.ts`: NextAuth endpoints
- `api/auth/register/route.ts`: User registration
- `api/cards/route.ts`: Create card
- `api/cards/[id]/route.ts`: Delete card
- `api/track/[slug]/route.ts`: Click tracking

---

#### Components (`components/`)

**UI Components (`ui/`):**
- `button.tsx`: Reusable button with variants
- `card.tsx`: Card container component
- `input.tsx`: Styled input field

**Feature Components:**
- `CreateCardModal.tsx`: Modal for card creation
  - Image upload (drag & drop)
  - Form inputs
  - Preview
  
- `DashboardClient.tsx`: Client-side dashboard
  - Card list display
  - Create card trigger
  - User info
  
- `SessionProvider.tsx`: NextAuth session wrapper
  
- `SocialCardItem.tsx`: Individual card display
  - Image preview
  - Stats (views, clicks)
  - Actions (copy, delete)

---

#### Libraries (`lib/`)

**`auth.ts`**
NextAuth configuration:
- Credentials provider
- JWT strategy
- Session callbacks

**`prisma.ts`**
Prisma client singleton:
- Database connection
- Development caching

**`utils.ts`**
Utility functions:
- `cn()`: Class name merger
- `generateSlug()`: Random slug generator
- `getBaseUrl()`: Get app URL

---

#### Types (`types/`)

**`next-auth.d.ts`**
TypeScript declarations for NextAuth:
- Extended session type
- User type with id

---

## 🔑 Key Features by File

### Authentication Flow
1. `register/page.tsx` → `api/auth/register/route.ts` → Database
2. `login/page.tsx` → `api/auth/[...nextauth]/route.ts` → Session
3. `lib/auth.ts` → Validates credentials

### Card Creation Flow
1. `CreateCardModal.tsx` → User uploads image
2. `api/cards/route.ts` → Processes & saves
3. Database stores base64 image + metadata
4. Returns unique slug

### Redirect Flow
1. User visits `/{slug}`
2. `[slug]/page.tsx` loads
3. Meta tags for social preview
4. Track view → Redirect to target URL
5. `api/track/[slug]/route.ts` → Track click

---

## 📊 Data Flow

```
User Input
    ↓
Frontend Component
    ↓
API Route
    ↓
Prisma Client
    ↓
Neon Database
    ↓
Response
    ↓
UI Update
```

---

## 🎨 Styling Architecture

- **Tailwind CSS**: Utility-first CSS framework
- **CSS Variables**: Theme colors in `globals.css`
- **shadcn/ui**: Component library base
- **Responsive**: Mobile-first design

---

## 🔒 Security Features

1. **Password Hashing**: bcryptjs (12 rounds)
2. **JWT Sessions**: NextAuth tokens
3. **Protected Routes**: Server-side auth checks
4. **CSRF Protection**: NextAuth built-in
5. **SQL Injection**: Prisma parameterized queries

---

## 📦 Dependencies Breakdown

### Core Framework
- `next@14.2.5`: React framework
- `react@18.3.1`: UI library
- `typescript@5.5.4`: Type safety

### Database & Auth
- `@prisma/client@5.18.0`: Database ORM
- `next-auth@4.24.7`: Authentication
- `bcryptjs@2.4.3`: Password hashing

### UI & Styling
- `tailwindcss@3.4.7`: CSS framework
- `@radix-ui/*`: Headless components
- `lucide-react@0.417.0`: Icons

### Image Processing
- `sharp@0.33.4`: Image optimization

### State & Utils
- `zustand@4.5.4`: State management
- `react-hot-toast@2.4.1`: Notifications
- `react-dropzone@14.2.3`: File upload

---

## 🚀 Build Process

1. TypeScript compilation
2. Next.js build
3. Prisma client generation
4. CSS processing (Tailwind)
5. Image optimization
6. Output: `.next/` directory

---

## 📈 Scalability Notes

**Current Setup (Free Tier):**
- Neon: 500MB storage
- Vercel: 100GB bandwidth/month
- ~100-200 cards capacity

**To Scale:**
- Migrate images to Cloudinary/S3
- Upgrade Neon plan
- Add Redis caching
- CDN for images

---

Yeh complete file structure hai aapke project ka! Har file ka specific purpose hai. 🎯
