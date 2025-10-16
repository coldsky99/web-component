# Project Structure

This document provides an overview of the project structure and architecture for the JLPT Learning Platform.

## 📁 Directory Structure

```
.
├── .github/                    # GitHub configuration
│   └── workflows/             # GitHub Actions CI/CD workflows
│       └── ci.yml             # Main CI pipeline
│
├── __tests__/                 # Jest unit and integration tests
│   └── components/            # Component tests
│       └── button.test.tsx    # Example button test
│
├── app/                       # Next.js App Router directory
│   ├── fonts/                 # Custom fonts
│   ├── globals.css            # Global styles and CSS variables
│   ├── layout.tsx             # Root layout with providers
│   └── page.tsx               # Homepage
│
├── components/                # React components
│   ├── ui/                    # shadcn/ui components
│   │   ├── button.tsx         # Button component
│   │   ├── card.tsx           # Card component
│   │   ├── dialog.tsx         # Modal/Dialog component
│   │   └── sonner.tsx         # Toast notification component
│   └── theme-provider.tsx     # Theme provider wrapper
│
├── e2e/                       # Playwright end-to-end tests
│   └── example.spec.ts        # Example E2E test
│
├── hooks/                     # Custom React hooks
│   ├── useMediaQuery.ts       # Hook for responsive media queries
│   └── useToast.ts            # Hook for toast notifications
│
├── lib/                       # Utility functions and configurations
│   ├── prisma.ts              # Prisma client singleton
│   └── utils.ts               # General utility functions (cn, etc.)
│
├── prisma/                    # Prisma ORM configuration
│   └── schema.prisma          # Database schema definition
│
├── public/                    # Static assets
│
├── .env                       # Environment variables (not committed)
├── .env.example               # Example environment variables
├── .eslintrc.json             # ESLint configuration
├── .gitignore                 # Git ignore rules
├── .prettierrc                # Prettier configuration
├── .prettierignore            # Prettier ignore rules
├── components.json            # shadcn/ui configuration
├── docker-compose.yml         # Docker Compose for PostgreSQL
├── jest.config.js             # Jest configuration
├── jest.setup.js              # Jest setup file
├── next.config.mjs            # Next.js configuration
├── package.json               # Node.js dependencies and scripts
├── playwright.config.ts       # Playwright configuration
├── postcss.config.mjs         # PostCSS configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── CONTRIBUTING.md            # Contributing guidelines
├── PROJECT_STRUCTURE.md       # This file
└── README.md                  # Main documentation

```

## 🏗️ Architecture Overview

### Frontend Architecture

The application follows a **component-based architecture** with Next.js 14's App Router:

1. **App Router (`app/`)**: Server components by default for optimal performance
2. **Components (`components/`)**: Reusable UI components
3. **Hooks (`hooks/`)**: Custom React hooks for shared logic
4. **Lib (`lib/`)**: Utility functions and configurations

### Backend Architecture

1. **API Routes**: Future API routes will be in `app/api/`
2. **Database**: PostgreSQL with Prisma ORM
3. **Data Models**: Defined in `prisma/schema.prisma`

### Styling Architecture

1. **Tailwind CSS**: Utility-first CSS framework
2. **CSS Variables**: Theme-based design tokens in `globals.css`
3. **shadcn/ui**: Pre-built accessible components
4. **Dark Mode**: System-aware theme switching with next-themes

## 🧩 Key Components

### UI Components (`components/ui/`)

All UI components follow the shadcn/ui pattern:

- Fully accessible (ARIA compliant)
- Type-safe with TypeScript
- Customizable with Tailwind classes
- Consistent styling with CSS variables

### Hooks (`hooks/`)

Custom hooks provide reusable functionality:

- `useMediaQuery`: Responsive breakpoint detection
- `useToast`: Toast notification system

### Utilities (`lib/`)

- `utils.ts`: Helper functions like `cn()` for class merging
- `prisma.ts`: Singleton Prisma client for database access

## 🗄️ Database Schema

Located in `prisma/schema.prisma`, the schema defines:

- Data models (tables)
- Relationships
- Indexes
- Constraints

### Current Models

- **User**: Basic user model with email and name

Future models will include:

- Vocabulary items
- Grammar patterns
- Practice tests
- User progress
- Flashcard decks

## 🧪 Testing Strategy

### Unit Tests (`__tests__/`)

- Component testing with React Testing Library
- Hook testing with React Hooks Testing Library
- Utility function testing

### E2E Tests (`e2e/`)

- Full user flow testing with Playwright
- Cross-browser testing (Chrome, Firefox, Safari)
- Visual regression testing capabilities

## 🚀 Development Workflow

### 1. Local Development

```bash
# Start database
docker-compose up -d

# Start dev server
npm run dev
```

### 2. Making Changes

```bash
# Run tests
npm run test

# Check linting
npm run lint

# Format code
npm run format
```

### 3. Database Changes

```bash
# Create migration
npm run db:migrate

# View database
npm run db:studio
```

## 🔧 Configuration Files

### TypeScript (`tsconfig.json`)

- Strict mode enabled
- Path aliases configured (`@/*`)
- Next.js plugin enabled

### ESLint (`.eslintrc.json`)

- Next.js recommended rules
- TypeScript support
- Prettier integration

### Tailwind (`tailwind.config.ts`)

- Custom design tokens
- shadcn/ui theme configuration
- Dark mode support
- Custom animations

### Prisma (`prisma/schema.prisma`)

- PostgreSQL provider
- Client generation settings
- Data model definitions

## 📦 Dependencies

### Core Dependencies

- **next**: React framework with SSR and routing
- **react**: UI library
- **typescript**: Type safety
- **@prisma/client**: Database client
- **tailwindcss**: Styling framework

### UI Dependencies

- **@radix-ui**: Accessible component primitives
- **lucide-react**: Icon library
- **next-themes**: Theme management
- **sonner**: Toast notifications

### Development Dependencies

- **eslint**: Code linting
- **prettier**: Code formatting
- **jest**: Unit testing
- **@playwright/test**: E2E testing
- **@testing-library/react**: Component testing
- **prisma**: Database toolkit

## 🌐 Environment Variables

Required environment variables (see `.env.example`):

- `DATABASE_URL`: PostgreSQL connection string
- `NODE_ENV`: Environment (development/production)

## 🔐 Security Considerations

1. **Environment Variables**: Never commit `.env` files
2. **API Routes**: Implement proper authentication/authorization
3. **Database**: Use parameterized queries (Prisma handles this)
4. **CORS**: Configure appropriately for production
5. **Input Validation**: Validate all user inputs

## 🚢 Deployment

### Build Process

```bash
npm run build
```

This:

1. Type checks with TypeScript
2. Builds Next.js application
3. Optimizes for production
4. Generates static assets

### Production Checklist

- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Build succeeds without errors
- [ ] All tests pass
- [ ] Performance metrics acceptable
- [ ] Security headers configured

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🔄 Future Enhancements

Planned architectural improvements:

1. **Authentication**: Add NextAuth.js or similar
2. **API Layer**: Implement tRPC or GraphQL
3. **State Management**: Add Zustand or similar if needed
4. **Caching**: Implement Redis for session/data caching
5. **File Storage**: Add S3 or similar for media uploads
6. **Real-time Features**: Consider WebSockets for live features
7. **Monitoring**: Add Sentry or similar for error tracking
8. **Analytics**: Implement usage tracking
