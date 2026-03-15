# NestJS System Parameters with Many-to-Many Relationships

A robust backend API built with NestJS, featuring user management, role-based access control, and hierarchical system parameters using Drizzle ORM and PostgreSQL.

## Features

- **User Management**: Complete CRUD operations for users with authentication
- **Role-Based Access Control**: JWT-based authentication with role guards
- **System Parameters**: Hierarchical parameter management (cities, countries, etc.)
- **Database**: PostgreSQL with Drizzle ORM for type-safe queries
- **Validation**: Zod schemas for request validation
- **Security**: Password hashing with bcrypt, CORS configuration

## Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Authentication**: JWT with Passport
- **Validation**: Zod
- **Language**: TypeScript

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nest-systemparams-mtm
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory with:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
JWT_SECRET=your_jwt_secret_key
PORT=3000
```

4. Set up the database:
```bash
# Generate migration files
npx drizzle-kit generate

# Run migrations
npx drizzle-kit migrate
```

## Running the Application

```bash
# Development mode with hot reload
npm run start:dev

# Production mode
npm run start:prod

# Debug mode
npm run start:debug
```

The API will be available at `http://localhost:3000` (or the port specified in your `.env`).

## API Endpoints

### Users
- `POST /users` - Create a new user
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `PATCH /users/:id` - Update user (SuperAdmin only)
- `DELETE /users/:id` - Delete user (SuperAdmin only)

### Authentication
- `POST /auth/login` - User login (endpoint may vary based on auth module)

## Database Schema

### Users
- `id`: UUID (Primary Key)
- `email`: VARCHAR (Unique)
- `password`: TEXT (Hashed)
- `name`: VARCHAR
- `roleId`: UUID (Foreign Key to Roles)
- `cityId`: UUID (Foreign Key to SystemParams)
- `countryId`: UUID (Foreign Key to SystemParams)

### Roles
- `id`: UUID (Primary Key)
- `name`: VARCHAR (Unique)
- `permissions`: JSONB

### System Parameters
- `id`: UUID (Primary Key)
- `name`: TEXT
- `type`: TEXT (e.g., "CITY_TYPE", "COUNTRY_TYPE")
- `isParent`: BOOLEAN
- `parentId`: UUID (Self-referencing for hierarchy)
- `code`: TEXT
- `createdAt`: TIMESTAMP
- `updatedAt`: TIMESTAMP

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode
npm run test:watch
```

## Linting and Formatting

```bash
# Lint code
npm run lint

# Format code
npm run format
```

## Build

```bash
npm run build
```

## Project Structure

```
src/
├── app.controller.ts
├── app.module.ts
├── app.service.ts
├── main.ts
├── auth/
│   ├── auth.guard.ts
│   └── roles.guard.ts
├── common/
│   ├── roles.decorator.ts
│   └── roles.enum.ts
├── drizzle/
│   ├── drizzle.module.ts
│   ├── schema/
│   │   ├── index.ts
│   │   ├── roles.schema.ts
│   │   ├── systemParams.schema.ts
│   │   └── users.schema.ts
│   └── types/
│       └── drizzle.d.ts
└── users/
    ├── users.controller.ts
    ├── users.module.ts
    ├── users.service.ts
    ├── dto/
    │   ├── create-user.dto.ts
    │   └── update-user.dto.ts
    └── entities/
        └── user.entity.ts
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the UNLICENSED license.

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
