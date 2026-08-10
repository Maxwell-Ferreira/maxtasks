# NestJS Backend with TypeORM & MySQL

## Overview
Structure the backend using NestJS, TypeORM, and MySQL. Do not use Domain-Driven Design (DDD). Group all modules under a `/modules` directory, and place the database connection configuration in a `/modules/config` folder.

## Project Type
BACKEND

## Success Criteria
- NestJS application configured with TypeORM and MySQL.
- Database connection managed within a dedicated config module (`/modules/config`).
- All other application modules placed strictly under `/modules`.

## Tech Stack
- **NestJS**: Scalable and opinionated Node.js framework.
- **TypeORM**: TypeScript ORM for robust database interactions.
- **MySQL**: Relational database for persistent storage.

## File Structure
```
src/
├── main.ts
├── app.module.ts
└── modules/
    ├── config/
    │   └── database/
    │       └── database.module.ts
    └── [other-modules]/
```

## Task Breakdown

### Task 1: Install Dependencies
- **Agent**: `@backend-specialist`
- **Skills**: `nodejs-best-practices`
- **Priority**: P1
- **Dependencies**: None
- **INPUT→OUTPUT→VERIFY**:
  - *Input*: Existing Node/Nest project environment.
  - *Output*: Added `@nestjs/typeorm`, `typeorm`, and `mysql2` to package.json.
  - *Verify*: `npm install` runs successfully.

### Task 2: Create Database Config Module
- **Agent**: `@backend-specialist`
- **Skills**: `clean-code`
- **Priority**: P1
- **Dependencies**: Task 1
- **INPUT→OUTPUT→VERIFY**:
  - *Input*: Installed dependencies and DB credentials.
  - *Output*: `/src/modules/config/database/database.module.ts` setting up `TypeOrmModule.forRootAsync()`.
  - *Verify*: App boots and connects to the MySQL database without connection errors.

### Task 3: Setup App Module & Folder Structure
- **Agent**: `@backend-specialist`
- **Skills**: `clean-code`
- **Priority**: P1
- **Dependencies**: Task 2
- **INPUT→OUTPUT→VERIFY**:
  - *Input*: Configured DB Module.
  - *Output*: `app.module.ts` importing the DB config module, removing old boilerplate, and setting up `/modules/` convention.
  - *Verify*: `npm run start:dev` works perfectly with the new folder structure.

## ✅ Phase X Verification Checklist
- [ ] Lint: `npm run lint` passes
- [ ] Build: `npm run build` succeeds
- [ ] Run: `npm run start:dev` successfully connects to MySQL
