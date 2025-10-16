# Contributing to JLPT Learning Platform

Thank you for your interest in contributing to the JLPT Learning Platform! This document provides guidelines and instructions for contributing to this project.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Pull Request Process](#pull-request-process)

## 📜 Code of Conduct

This project adheres to a code of conduct. By participating, you are expected to uphold this code. Please be respectful and constructive in all interactions.

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- Node.js (v18 or higher)
- npm or yarn
- Docker Desktop
- Git

### Setting Up the Development Environment

1. **Fork the repository** on GitHub

2. **Clone your fork**:

   ```bash
   git clone https://github.com/your-username/project.git
   cd project
   ```

3. **Add upstream remote**:

   ```bash
   git remote add upstream https://github.com/original-owner/project.git
   ```

4. **Install dependencies**:

   ```bash
   npm install
   ```

5. **Start the database**:

   ```bash
   docker-compose up -d
   ```

6. **Set up the database**:

   ```bash
   npm run db:generate
   npm run db:migrate
   ```

7. **Start the development server**:
   ```bash
   npm run dev
   ```

## 🔄 Development Workflow

### Creating a New Branch

Always create a new branch for your work:

```bash
# Update your main branch
git checkout main
git pull upstream main

# Create a new feature branch
git checkout -b feature/your-feature-name

# Or for a bug fix
git checkout -b fix/your-bug-fix-name
```

### Branch Naming Conventions

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation changes
- `refactor/` - Code refactoring
- `test/` - Adding or updating tests
- `chore/` - Maintenance tasks

## 💻 Coding Standards

### TypeScript

- Use TypeScript for all new code
- Enable strict mode
- Define proper types and interfaces
- Avoid using `any` type unless absolutely necessary

### Code Style

This project uses **ESLint** and **Prettier** for code formatting and linting.

**Before committing**:

```bash
# Format your code
npm run format

# Check for linting errors
npm run lint

# Fix linting errors
npm run lint:fix
```

### File Organization

```
app/              # Next.js pages and routes (App Router)
components/       # Reusable React components
  ui/            # shadcn/ui components
hooks/           # Custom React hooks
lib/             # Utility functions and configurations
prisma/          # Database schema and migrations
e2e/             # End-to-end tests
__tests__/       # Unit and integration tests
```

### Component Guidelines

1. **Use functional components** with hooks
2. **Keep components small and focused** on a single responsibility
3. **Use TypeScript** for prop types
4. **Export components as named exports** when possible

Example:

```tsx
import { cn } from "@/lib/utils";

interface ButtonProps {
  variant?: "default" | "primary" | "secondary";
  children: React.ReactNode;
  onClick?: () => void;
}

export function Button({
  variant = "default",
  children,
  onClick,
}: ButtonProps) {
  return (
    <button className={cn("btn", `btn-${variant}`)} onClick={onClick}>
      {children}
    </button>
  );
}
```

### Naming Conventions

- **Components**: PascalCase (e.g., `UserProfile.tsx`)
- **Utilities**: camelCase (e.g., `formatDate.ts`)
- **Hooks**: camelCase with `use` prefix (e.g., `useAuth.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)

## 🧪 Testing Guidelines

### Unit Tests

- Write tests for all new components and utilities
- Use Jest and React Testing Library
- Aim for >80% code coverage

**Running tests**:

```bash
npm run test
npm run test:watch
npm run test:coverage
```

**Example test**:

```tsx
import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("renders correctly", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });
});
```

### E2E Tests

- Write E2E tests for critical user flows
- Use Playwright for E2E testing

**Running E2E tests**:

```bash
npm run test:e2e
npm run test:e2e:ui
```

### Testing Best Practices

1. **Write descriptive test names** that explain what is being tested
2. **Follow the AAA pattern**: Arrange, Act, Assert
3. **Test behavior, not implementation**
4. **Mock external dependencies** appropriately
5. **Keep tests independent** of each other

## 📝 Commit Message Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, no logic changes)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```
feat(auth): add user login functionality

Implemented user authentication with JWT tokens.
Added login form and validation.

Closes #123
```

```
fix(ui): correct button alignment on mobile

Fixed flexbox alignment issue that caused buttons
to overflow on small screens.
```

```
docs: update README with setup instructions
```

## 🔀 Pull Request Process

### Before Submitting

1. **Ensure all tests pass**:

   ```bash
   npm run ci
   ```

2. **Update documentation** if needed

3. **Add tests** for new features

4. **Rebase on the latest main**:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

### Submitting a Pull Request

1. **Push your branch** to your fork:

   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create a Pull Request** on GitHub

3. **Fill out the PR template** with:
   - Description of changes
   - Related issue(s)
   - Screenshots (if applicable)
   - Checklist completion

4. **Respond to review feedback** promptly

### PR Requirements

- ✅ All CI checks must pass
- ✅ Code must be reviewed by at least one maintainer
- ✅ All conversations must be resolved
- ✅ Branch must be up-to-date with main

## 🗄️ Database Changes

When making changes to the database schema:

1. **Update the Prisma schema** (`prisma/schema.prisma`)

2. **Create a migration**:

   ```bash
   npm run db:migrate
   ```

3. **Name your migration descriptively**

4. **Test the migration** thoroughly

5. **Include migration files** in your PR

## 🔍 Code Review Process

All submissions require review. We use GitHub pull requests for this purpose.

### For Reviewers

- Check code quality and adherence to standards
- Verify tests are comprehensive
- Ensure documentation is updated
- Test the changes locally if needed

### For Contributors

- Be open to feedback
- Make requested changes promptly
- Ask questions if feedback is unclear

## 🐛 Reporting Bugs

When reporting bugs, please include:

1. **Clear description** of the issue
2. **Steps to reproduce** the problem
3. **Expected behavior**
4. **Actual behavior**
5. **Environment details** (OS, Node version, etc.)
6. **Screenshots or logs** if applicable

## 💡 Suggesting Features

When suggesting features, please include:

1. **Clear description** of the feature
2. **Use case** explaining why it's valuable
3. **Proposed implementation** (if you have ideas)
4. **Alternatives considered**

## 📞 Getting Help

If you need help:

- Check existing documentation
- Search existing issues
- Ask questions in GitHub Discussions
- Reach out to maintainers

## 🎉 Recognition

Contributors will be recognized in:

- The project README
- Release notes
- GitHub contributors page

Thank you for contributing to the JLPT Learning Platform! 🙏
