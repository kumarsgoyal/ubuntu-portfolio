# Changelog

All notable changes to this project will be documented in this file.

## [2.1.0] - 2026-04-23

### Added
- 🌗 Dark/Light theme toggle with localStorage persistence
- ⌨️ Keyboard shortcuts (Alt+Tab, Alt+F4, Ctrl+Alt+T, Ctrl+Alt+L, Super, Esc)
- 📱 Progressive Web App (PWA) support with manifest.json
- 🚀 Lazy loading for all app components using Next.js dynamic imports
- 🎨 Enhanced SEO with Open Graph, Twitter Cards, and JSON-LD structured data
- 💻 Enhanced terminal with new commands (contact, social, banner, whoami, date, echo)
- 📝 ESLint and Prettier configuration for code quality
- 🔧 TypeScript support with tsconfig.json
- ⏰ Improved clock that updates every second (previously 10 seconds)
- 📊 Image optimization configuration with Next.js config

### Changed
- Updated Meta component with comprehensive SEO tags
- Enhanced help command in terminal with better formatting
- Improved Settings app with theme toggle UI
- Updated README.md with new features and keyboard shortcuts
- Clock component now updates every second instead of every 10 seconds

### Added Files
- `contexts/ThemeContext.js` - Theme management context
- `hooks/useKeyboardShortcuts.js` - Keyboard shortcuts hook
- `.eslintrc.json` - ESLint configuration
- `.prettierrc` - Prettier configuration
- `.prettierignore` - Prettier ignore patterns
- `tsconfig.json` - TypeScript configuration
- `next-env.d.ts` - Next.js TypeScript declarations
- `next.config.js` - Next.js configuration
- `public/manifest.json` - PWA manifest
- `ENHANCEMENTS.md` - Detailed enhancement documentation
- `CHANGELOG.md` - This file

### Performance
- Reduced initial bundle size with code splitting
- Faster Time to Interactive (TTI) with lazy loading
- Better image optimization with Next.js Image component support
- Enabled SWC minifier for faster builds

### Developer Experience
- Added npm scripts for linting and formatting
- TypeScript support for gradual migration
- Better code quality with ESLint rules
- Consistent code style with Prettier

## [2.0.0] - 2024

### Initial Release
- Ubuntu 20.04 themed portfolio
- Interactive desktop environment
- Applications: Terminal, VSCode, Chrome, Spotify, etc.
- Window management with drag and drop
- Lock screen and boot screen
- Settings app with wallpaper selection
- About Me, Projects, and Experience sections

---

## Version Format

This project follows [Semantic Versioning](https://semver.org/):
- MAJOR version for incompatible API changes
- MINOR version for new functionality in a backwards compatible manner
- PATCH version for backwards compatible bug fixes
