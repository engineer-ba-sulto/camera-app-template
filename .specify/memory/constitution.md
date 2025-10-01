<!--
Sync Impact Report:
- Version change: none → 1.0.0
- Added sections: Core Principles, Governance
- Principles added:
  - Technology Stack
  - File Length and Structure
  - OOP First
  - Single Responsibility Principle
  - Modular Design
  - Responsibility Separation Patterns
  - Function and Class Size
  - Naming and Readability
  - Scalability Mindset
  - Avoid God Classes
  - Project Structure
  - File Naming Conventions
- Templates requiring updates:
  - ✅ .specify/templates/plan-template.md
  - ✅ .specify/templates/tasks-template.md
  - ⚠ .specify/templates/spec-template.md (No update needed at this time)
-->

# Camera App Template Constitution

## Core Principles

### I. Technology Stack

The project will use the following technologies: React Native, Expo, TypeScript, Expo Router, NativeWind, Bun, ESLint, Prettier, React Hook Form, Zod, and date-fns.

### II. File Length and Structure

No file should exceed 500 lines. If a file approaches 400 lines, it must be broken up immediately. Files should be kept small and logically grouped using folders and clear naming conventions.

### III. OOP First

All functionality, no matter how small, must be encapsulated within a dedicated class, struct, or protocol. The project will favor composition over inheritance, and all code must be designed for reusability.

### IV. Single Responsibility Principle

Every file, class, and function must have a single, well-defined responsibility. If any component has multiple responsibilities, it must be split.

### V. Modular Design

Code should be modular, allowing components to be interchangeable, testable, and isolated. Components should be reusable across different screens or even projects. Tight coupling between components must be minimized through dependency injection or protocols.

### VI. Responsibility Separation Patterns

Logic will be separated according to the following directory structure:

- UI logic: `hooks/`
- Business logic: `utils/`
- State management: `providers/`
- Screen display: `app/` (Expo Router file-based routing)
  Views and business logic must never be mixed directly.

### VII. Function and Class Size

Functions should be kept under 30-40 lines. Classes exceeding 200 lines should be evaluated for splitting into smaller, more manageable helper classes.

### VIII. Naming and Readability

All class, method, and variable names must be descriptive and clearly reveal their intention. Vague names such as `data`, `info`, `helper`, or `temp` are forbidden.

### IX. Scalability Mindset

All code must be written with scalability in mind, as if another developer will be responsible for scaling it. Extension points, such as protocol conformance and dependency injection, should be included from the beginning.

### X. Avoid God Classes

Single files or classes that hold excessive functionality (e.g., massive Screen, Hook, or Utils files) are not allowed. Logic must be split across the defined project structure (`app/`, `hooks/`, `utils/`, `providers/`, etc.).

### XI. Project Structure

The project will adhere to the following directory structure:

```
src/
├── app/                # Expo Router screens
├── constants/          # Constants and configuration
├── hooks/              # Custom hooks
├── types/              # Type definitions
├── utils/              # Business logic + external services
├── components/         # UI components
│   ├── liquid-glass/   # Example: Components for a specific feature
│   ├── screens/        # Example: Components used only in specific screens
│   └── ui/             # Example: Generic, reusable UI components
└── providers/          # Custom providers
```

### XII. File Naming Conventions

- **Components**: PascalCase + purpose suffix (e.g., `LoginScreen.tsx`, `UserProfile.tsx`)
- **Hooks**: `use` + feature name + purpose (e.g., `useAuth.ts`, `useApi.ts`)
- **Types**: feature name + purpose (e.g., `auth.ts`, `user.ts`)
- **Utils**: feature name + purpose (e.g., `authUtils.ts`, `validation.ts`)
- **Providers**: feature name + `Provider` (e.g., `AuthProvider.tsx`, `ThemeProvider.tsx`)

## Governance

This Constitution is the single source of truth for all development practices. Any amendments require thorough documentation, team approval, and a clear migration plan. All code reviews must verify compliance with these principles.

**Version**: 1.0.0 | **Ratified**: 2025-10-01 | **Last Amended**: 2025-10-01
