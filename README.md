<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="200" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://coveralls.io/github/nestjs/nest?branch=master" target="_blank"><img src="https://coveralls.io/repos/github/nestjs/nest/badge.svg?branch=master#9" alt="Coverage" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

# NestJS 101

A modern NestJS application with best practices, configuration management, and API documentation.

## Features

- 🚀 NestJS framework with TypeScript
- 📝 Swagger API documentation
- 🔒 Environment configuration
- ✅ Input validation
- 🔄 CORS enabled
- 📦 Modular architecture
- 🎨 Prettier & ESLint configuration
- 🔍 TypeScript strict mode

## Prerequisites

- Node.js (v16 or later)
- npm (v7 or later)

## Installation

```bash
# Install NestJS CLI globally
$ npm i -g @nestjs/cli

# Clone the repository
$ git clone <repository-url>
$ cd nest101

# Install dependencies
$ npm install
```

## Configuration

The application uses environment variables for configuration. Create a `.env` file in the root directory with the following variables:

```env
PORT=3000
DATABASE_HOST=localhost
DATABASE_PORT=5432
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1d
```

## Project Structure

```
├── src/                    # Source files
│   ├── config/            # Configuration files
│   ├── app.controller.ts  # Root controller
│   ├── app.module.ts      # Root module
│   ├── app.service.ts     # Root service
│   └── main.ts           # Application entry point
├── test/                  # Test files
├── dist/                  # Compiled output
├── node_modules/          # Dependencies
├── .editorconfig         # Editor configuration
├── .eslintrc.js         # ESLint configuration
├── .gitattributes       # Git attributes
├── .gitignore           # Git ignore rules
├── .prettierrc          # Prettier configuration
├── nest-cli.json        # NestJS CLI configuration
├── package.json         # Project metadata and dependencies
├── tsconfig.json        # TypeScript configuration
└── tsconfig.build.json  # TypeScript build configuration
```

## Running the Application

```bash
# Development
$ npm run start

# Watch mode
$ npm run start:dev

# Production mode
$ npm run start:prod
```

## API Documentation

Once the application is running, you can access the Swagger API documentation at:

```
http://localhost:3000/docs
```

## Available Scripts

```bash
# Build the application
$ npm run build

# Format code
$ npm run format

# Lint code
$ npm run lint

# Run tests
$ npm run test

# Run tests in watch mode
$ npm run test:watch

# Run tests with coverage
$ npm run test:cov

# Run e2e tests
$ npm run test:e2e
```

## Development

### Code Style

The project uses ESLint and Prettier for code formatting. The configuration can be found in:
- `.eslintrc.js`
- `.prettierrc`

### Git Configuration

The project uses Git hooks and configuration files to ensure code quality:
- `.gitattributes` - Enforces consistent line endings
- `.gitignore` - Specifies intentionally untracked files

### Editor Configuration

The project includes an `.editorconfig` file to maintain consistent coding styles across different editors and IDEs.

## Dependencies

### Production Dependencies
- @nestjs/common
- @nestjs/config
- @nestjs/core
- @nestjs/platform-express
- @nestjs/swagger
- class-transformer
- class-validator
- reflect-metadata
- rxjs

### Development Dependencies
- @nestjs/cli
- @types/node
- typescript
- eslint
- prettier
- jest

## License

This project is licensed under the MIT License - see the LICENSE file for details.
