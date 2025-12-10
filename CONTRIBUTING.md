# Contributing to Xandeum pNode Analytics

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Report bugs responsibly
- Credit original authors

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Git
- Basic TypeScript knowledge
- React familiarity

### Local Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/YOUR_USERNAME/xandeum-analytics.git
   cd xandeum-analytics
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Access Application**
   Open `http://localhost:5173` in your browser

## Development Workflow

### Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### Code Style
- Use TypeScript for type safety
- Follow existing code patterns
- Use meaningful variable names
- Add comments for complex logic
- Keep components focused and reusable

### Components Structure
```typescript
// Good component structure
interface MyComponentProps {
  title: string;
  onAction: (data: unknown) => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({ title, onAction }) => {
  // Component logic here
  return (
    <div className="...">
      {title}
    </div>
  );
};
```

### TypeScript Guidelines
- Use `type` for type aliases
- Use `interface` for object shapes
- Use type-only imports: `import type { Type } from 'module'`
- Avoid `any`, use proper types
- Add return types to functions

### Styling with Tailwind CSS
- Use Tailwind utility classes for styling
- Avoid inline styles
- Keep CSS classes concise
- Use responsive design principles

Example:
```typescript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Content */}
</div>
```

## Testing

While tests aren't required for basic PRs, tested code is preferred:

```bash
npm test
```

## Commit Guidelines

Use conventional commits:
```
feat: Add new feature
fix: Fix bug description
docs: Update documentation
style: Format code
refactor: Refactor component
test: Add tests
chore: Update dependencies
```

Example:
```
feat: Add pNode export functionality

- Export pNode data to CSV
- Add download button to table header
- Include all metrics in export
```

## Making Changes

### Add a New Feature

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/your-feature
   ```

2. **Implement Feature**
   - Add TypeScript types in `src/types/`
   - Create components in `src/components/`
   - Add utilities in `src/utils/`
   - Update services if needed

3. **Test Locally**
   ```bash
   npm run build  # Check for TypeScript errors
   npm run dev    # Manual testing
   ```

4. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat: Your feature description"
   ```

5. **Push to Fork**
   ```bash
   git push origin feature/your-feature
   ```

6. **Create Pull Request**
   - Go to GitHub and create PR
   - Describe what your feature does
   - Reference any related issues

### Fix a Bug

1. **Create Bug Fix Branch**
   ```bash
   git checkout -b fix/bug-description
   ```

2. **Fix the Issue**
   - Locate the problematic code
   - Fix and test thoroughly
   - Add comments explaining the fix

3. **Submit PR**
   - Include what the bug was
   - Explain the fix
   - Reference the issue if applicable

## Feature Ideas

Here are some areas for contribution:

### Visualization & Charts
- Add performance trend charts
- Historical uptime graphs
- Skip rate trends
- Stake distribution pie charts

### Performance Enhancements
- Implement virtual scrolling for large tables
- Add data pagination
- Optimize RPC queries
- Cache strategy improvements

### Features
- Export to CSV/JSON
- Advanced filtering options
- Node comparison tool
- Real-time alerts
- Dark mode
- Node reputation scoring

### Documentation
- Add more code comments
- Improve README
- Create video tutorials
- Add architecture diagrams

### Testing
- Unit tests for utilities
- Component snapshot tests
- Integration tests
- E2E tests

## Pull Request Process

1. **Update Your Branch**
   ```bash
   git fetch origin
   git rebase origin/main
   ```

2. **Build and Test**
   ```bash
   npm run build
   npm run lint
   ```

3. **Push and Create PR**
   - Title: Clear, descriptive
   - Description: What and why
   - Link issues if applicable
   - Add before/after screenshots if UI change

4. **Code Review**
   - Respond to feedback professionally
   - Make requested changes
   - Re-request review when ready

5. **Merge**
   - Once approved, PR will be merged
   - Delete your feature branch

## Coding Standards

### File Naming
- Components: `PascalCase` → `ComponentName.tsx`
- Utils/Hooks: `camelCase` → `useMyHook.ts`
- Types: `camelCase` → `myType.ts`

### Import Organization
```typescript
// 1. External dependencies
import React from 'react';
import type { AxiosInstance } from 'axios';

// 2. Internal imports
import { PNode } from '../types';
import { formatStake } from '../utils/formatting';

// 3. Styles
import './Component.css';
```

### Naming Conventions
```typescript
// Constants
const MAX_RETRIES = 3;

// Functions
function handleSubmit() {}
const fetchData = async () => {};

// React Components
const MyComponent: React.FC = () => {};

// Event Handlers
const onSubmit = () => {};
const handleClick = () => {};

// Boolean Variables
const isLoading = false;
const hasError = true;
```

## Performance Considerations

- Minimize re-renders with `useCallback` and `useMemo`
- Cache RPC responses
- Lazy load components
- Optimize bundle size
- Avoid inline objects in render

## Security

- Never commit API keys or secrets
- Use environment variables
- Validate user inputs
- Sanitize RPC responses
- Report security issues privately

## Documentation

Update docs when:
- Adding new features
- Changing API behavior
- Modifying setup steps
- Adding dependencies

## Questions?

- Check existing GitHub issues
- Ask in PRs/Discussions
- Join [Xandeum Discord](https://discord.gg/uqRSmmM5m)
- Review project documentation

## Recognition

Contributors will be:
- Listed in README
- Credited in release notes
- Mentioned in project updates

## License

By contributing, you agree your code will be licensed under the project's license.

---

**Happy contributing! Every contribution makes the project better! 🚀**
