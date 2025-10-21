<h1 align="center">Chrome Extension with React and Typescript Starter Pack</h1>
<p>
  <a href="https://github.com/thmsgbrt/Chrome-Extension-with-React-and-Typescript-Starter-Pack#readme">
    <img alt="Documentation" src="https://img.shields.io/badge/documentation-yes-brightgreen.svg" target="_blank" />
  </a>
  <a href="https://github.com/thmsgbrt/Chrome-Extension-with-React-and-Typescript-Starter-Pack/graphs/commit-activity">
    <img alt="Maintenance" src="https://img.shields.io/badge/Maintained%3F-yes-green.svg" target="_blank" />
  </a>
  <a href="https://github.com/thmsgbrt/Chrome-Extension-with-React-and-Typescript-Starter-Pack/blob/master/LICENSE">
    <img alt="License: ISC" src="https://img.shields.io/badge/License-ISC-yellow.svg" target="_blank" />
  </a>
  <a href="https://twitter.com/Guibz16">
    <img alt="Twitter: Guibz16" src="https://img.shields.io/twitter/follow/Guibz16.svg?style=social" target="_blank" />
  </a>
</p>

> A modern starter pack to create a Chrome Extension using TypeScript 5.7, React 18, Vite, and comprehensive testing

## ✨ Features

- **TypeScript 5.7** - Latest TypeScript with strict mode
- **React 18** - Modern React with latest features
- **Vite** - Lightning-fast build tool for popup
- **Webpack 5** - For background and content scripts
- **Vitest** - Unit testing with great DX
- **Playwright** - E2E testing for Chrome extensions
- **ESLint** - Code linting with TypeScript support
- **Modern Syntax** - ES2020+ features and best practices

### 🏠 [Homepage](https://github.com/thmsgbrt/Chrome-Extension-with-React-and-Typescript-Starter-Pack#readme)

## Tutorial

Learn to build this Starter Pack step by step

- [Medium Publication](https://medium.com/@th.guibert/create-a-chrome-extension-using-react-and-typescript-50e94e14320c)

## Install

```sh
npm install && cd src/popup && npm install
```

## Development

### Watch mode (auto-rebuild on changes)

```sh
npm run watch
```

This will start:
- Webpack in watch mode for background and content scripts
- Vite dev server for the popup

### Build for production

```sh
npm run build
```

### Testing

#### Unit Tests (TDD with Vitest)

```sh
# Run tests
npm test

# Run tests in watch mode
npm run test -- --watch

# Run tests in popup directory
cd src/popup && npm test
```

#### E2E Tests (Playwright)

```sh
# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui
```

### Linting

```sh
# Lint all files
npm run lint

# Auto-fix linting issues
npm run lint:fix

# Type check
npm run type-check
```

### Create Extension Package

```sh
npm run zip
```

This creates `extension.zip` ready for Chrome Web Store upload.

## Project Structure

```
├── src/
│   ├── background/          # Background script
│   │   ├── background.ts
│   │   └── background.test.ts
│   ├── contentscript/       # Content script
│   │   ├── contentscript.ts
│   │   ├── contentscript.scss
│   │   └── contentscript.test.ts
│   ├── popup/               # React popup UI
│   │   ├── src/
│   │   │   ├── App.tsx
│   │   │   ├── App.test.tsx
│   │   │   └── main.tsx
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   └── package.json
│   └── assets/              # Shared assets
├── e2e/                     # E2E tests
│   └── extension.spec.ts
├── dist/                    # Built extension
├── webpack.config.js        # Webpack config
├── tsconfig.json           # TypeScript config
├── vitest.config.ts        # Vitest config
├── playwright.config.ts    # Playwright config
└── package.json
```

## Tech Stack

- **TypeScript 5.7** - Type safety and modern JS features
- **React 18** - UI library with concurrent features
- **Vite 6** - Fast build tool and dev server
- **Webpack 5** - Module bundler for extension scripts
- **Vitest 2** - Fast unit testing framework
- **Playwright 1.49** - Reliable E2E testing
- **ESLint 9** - Code quality and consistency

## Author

👤 **Guibert Thomas**

- LinkedIn: [thomas-guibert](https://www.linkedin.com/in/thomas-guibert/)
- Github: [thmsgbrt](https://github.com/thmsgbrt)
- Medium: [@thmsgbrt](https://medium.com/@th.guibert)
- Twitter: [@Guibz16](https://twitter.com/Guibz16)

## 🤝 Contributing

Contributions, issues and feature requests are welcome!<br />Feel free to check [issues page](https://github.com/thmsgbrt/Chrome-Extension-with-React-and-Typescript-Starter-Pack/issues).

## Show your support

Give a ⭐️ if this project helped you!

## 📝 License

Copyright © 2019 [Guibert Thomas](https://github.com/thmsgbrt).<br />
This project is [ISC](https://github.com/thmsgbrt/Chrome-Extension-with-React-and-Typescript-Starter-Pack/blob/master/LICENSE) licensed.

---

_This README was generated with ❤️ by [readme-md-generator](https://github.com/kefranabg/readme-md-generator)_
