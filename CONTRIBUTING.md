# Contributing to Mini Games Web Application

First off, thank you for considering contributing to this project! 🎉

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Process](#development-process)
- [Style Guidelines](#style-guidelines)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)

## 📜 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to [your.email@example.com].

## 🚀 Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/your-username/games-web.git
   cd games-web
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```
4. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 🤝 How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the issue
- **Expected behavior** vs **actual behavior**
- **Screenshots** if applicable
- **Environment details** (browser, OS, Node version)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Clear title and description**
- **Use case** - why would this be useful?
- **Mockups or examples** if applicable

### Adding New Games

Want to add a new game? Awesome! Follow this structure:

1. Create a new folder in `src/components/YourGame/`
2. Include `YourGame.jsx` and `YourGame.css`
3. Follow the existing game structure:
   - Rules View
   - Playing View
   - Results View
4. Add route in `App.jsx`
5. Add game card in `Home.jsx`
6. Update documentation

## 💻 Development Process

### Component Structure

Each game component should follow this pattern:

```jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-modal';
import { BiArrowBack } from 'react-icons/bi';
import { CgClose } from 'react-icons/cg';
import './YourGame.css';

Modal.setAppElement('#root');

const YourGame = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('rules'); // rules, playing, results

  // Your game logic here

  return (
    // Your JSX here
  );
};

export default YourGame;
```

### View States

Every game must have three view states:

1. **Rules View**
   - Display game instructions
   - "Start Playing" button
   - Back button to home

2. **Playing View**
   - Active game interface
   - Score/timer display
   - Rules button (opens modal)

3. **Results View**
   - Win/loss message
   - Final score
   - "Play Again" button
   - Back to home button

### CSS Structure

```css
/* Container */
.your-game-container {
}

/* Header */
.your-game-header {
}

/* Rules View */
.rules-content {
}
.rules-list {
}

/* Playing View */
.playing-content {
}

/* Results View */
.results-content {
}

/* Modal */
.modal-content {
}

/* Responsive - Tablet */
@media (max-width: 768px) {
}

/* Responsive - Mobile */
@media (max-width: 480px) {
}
```

## 🎨 Style Guidelines

### JavaScript/React

- Use **functional components** with hooks
- Use **meaningful variable names**
- Add **comments** for complex logic
- Keep components **small and focused**
- Follow **DRY principle** (Don't Repeat Yourself)

### CSS

- Use **BEM-like naming** (component-element)
- Keep selectors **specific** to avoid conflicts
- Use **meaningful class names**
- Add comments for **complex styling**
- Ensure **responsive design** for all screen sizes

### File Organization

```
src/
└── components/
    └── YourComponent/
        ├── YourComponent.jsx    ← Component logic
        └── YourComponent.css    ← Component styles
```

## 📝 Commit Guidelines

### Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, etc.)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples

```bash
feat: add sound effects to emoji game

Added background music and click sounds to enhance user experience.
Sounds can be toggled on/off in settings.

Closes #123
```

```bash
fix: prevent double-click on card flip game

Fixed issue where rapidly clicking cards could cause state inconsistency.
Added isChecking flag to prevent concurrent card flips.

Fixes #456
```

## 🔄 Pull Request Process

1. **Update documentation** for any changes
2. **Add tests** if applicable
3. **Ensure responsive design** works on all devices
4. **Update README.md** if needed
5. **Follow commit message guidelines**
6. **Request review** from maintainers

### PR Checklist

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No console warnings/errors
- [ ] Responsive on mobile/tablet/desktop
- [ ] All tests pass
- [ ] PR title is clear and descriptive

## 🧪 Testing

Before submitting:

```bash
# Run the app
npm start

# Build for production
npm run build

# Test on different browsers
# Test on mobile devices
# Test all game functionality
```

## 📚 Additional Resources

- [React Documentation](https://reactjs.org/)
- [React Router Documentation](https://reactrouter.com/)
- [React Hooks Guide](https://reactjs.org/docs/hooks-intro.html)
- [CSS Tricks](https://css-tricks.com/)

## ❓ Questions?

Feel free to:

- Open an issue
- Contact the maintainers
- Join our community discussions

## 🙏 Thank You!

Your contributions make this project better for everyone. We appreciate your time and effort!

---

Happy Coding! 🚀
