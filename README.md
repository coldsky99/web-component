# JLPT Learning Platform

A modern, full-stack web application for Japanese Language Proficiency Test (JLPT) learning and practice. Built with Next.js 14, TypeScript, Tailwind CSS, and Prisma.

## 🚀 Features

- **Next.js 14** with App Router for optimal performance and SEO
- **TypeScript** for type-safe development
- **Tailwind CSS** for utility-first styling
- **shadcn/ui** for beautiful, accessible UI components
- **Prisma** ORM with PostgreSQL for robust data management
- **Jest & React Testing Library** for unit and integration testing
- **Playwright** for end-to-end testing
- **ESLint & Prettier** for code quality and formatting
- **Docker Compose** for local PostgreSQL development

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop) (for local database)
- [Git](https://git-scm.com/)

## 🛠️ Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd project
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration if needed. The default values work with the Docker Compose setup.

### 4. Start the PostgreSQL database

```bash
docker-compose up -d
```

This will start a PostgreSQL database on port 5432.

### 5. Set up the database

Generate Prisma client and run migrations:

```bash
npm run db:generate
npm run db:migrate
```

### 6. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
.
├── app/                    # Next.js app directory (routes and pages)
├── components/            # React components
│   └── ui/               # shadcn/ui components
├── hooks/                # Custom React hooks
│   ├── useMediaQuery.ts  # Media query hook
│   └── useToast.ts       # Toast notification hook
├── lib/                  # Utility functions and configurations
│   ├── prisma.ts         # Prisma client singleton
│   └── utils.ts          # General utilities
├── prisma/               # Prisma schema and migrations
│   └── schema.prisma     # Database schema
├── e2e/                  # Playwright E2E tests
├── __tests__/            # Jest unit and integration tests
├── public/               # Static assets
├── .github/              # GitHub Actions workflows
└── docker-compose.yml    # Docker Compose configuration
```

## 🧪 Testing

### Unit and Integration Tests

Run Jest tests:

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### End-to-End Tests

Run Playwright E2E tests:

```bash
# Run E2E tests
npm run test:e2e

# Run E2E tests in UI mode
npm run test:e2e:ui
```

## 🎨 Code Quality

### Linting

```bash
# Check for linting errors
npm run lint

# Fix linting errors automatically
npm run lint:fix
```

### Formatting

```bash
# Format code with Prettier
npm run format

# Check formatting without modifying files
npm run format:check
```

## 🗄️ Database Management

### Prisma Commands

```bash
# Generate Prisma Client
npm run db:generate

# Create a new migration
npm run db:migrate

# Deploy migrations (production)
npm run db:migrate:deploy

# Push schema changes without migrations
npm run db:push

# Open Prisma Studio (database GUI)
npm run db:studio

# Seed the database
npm run db:seed
```

## 🚢 Deployment

### Build for production

```bash
npm run build
```

### Start production server

```bash
npm start
```

## 🔧 Available Scripts

| Script                  | Description                                   |
| ----------------------- | --------------------------------------------- |
| `npm run dev`           | Start development server                      |
| `npm run build`         | Build for production                          |
| `npm start`             | Start production server                       |
| `npm run lint`          | Run ESLint                                    |
| `npm run lint:fix`      | Fix ESLint errors                             |
| `npm run format`        | Format code with Prettier                     |
| `npm run format:check`  | Check code formatting                         |
| `npm run test`          | Run Jest tests                                |
| `npm run test:watch`    | Run Jest in watch mode                        |
| `npm run test:coverage` | Run Jest with coverage report                 |
| `npm run test:e2e`      | Run Playwright E2E tests                      |
| `npm run test:e2e:ui`   | Run Playwright E2E tests in UI mode           |
| `npm run db:generate`   | Generate Prisma Client                        |
| `npm run db:migrate`    | Run database migrations                       |
| `npm run db:push`       | Push schema changes to database               |
| `npm run db:studio`     | Open Prisma Studio                            |
| `npm run ci`            | Run all CI checks (format, lint, test, build) |

## 🧩 UI Components

This project uses [shadcn/ui](https://ui.shadcn.com/) components. Available components include:

- **Button** - Versatile button component with multiple variants
- **Card** - Card container with header, content, and footer sections
- **Dialog** - Modal dialog for overlays and confirmations
- **Toaster** - Toast notifications using Sonner

To add more shadcn/ui components, use the CLI or manually add them to the `components/ui` directory.

## 🔗 Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Playwright Documentation](https://playwright.dev/docs/intro)

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- shadcn for the beautiful UI components
- Prisma team for the excellent ORM
