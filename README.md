# 🎮 Mini Games Web Application

A professional, fully responsive mini games web application built with React featuring 4 interactive games. Perfect for showcasing modern React development skills with clean code architecture, state management, and engaging UI/UX design.

[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![React Router](https://img.shields.io/badge/React%20Router-6.20.0-red.svg)](https://reactrouter.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 🌟 Live Demo

[View Live Demo](#) <!-- Add your deployed link here -->

## 📸 Screenshots

<!-- Add screenshots of your application here -->

## ✨ Features

### Core Features

- **4 Interactive Games** with unique gameplay mechanics
- **Fully Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **Modern UI/UX** with gradient backgrounds and smooth animations
- **React Hooks** for state management (useState, useEffect)
- **React Router** for client-side routing
- **Modal Popups** for game rules using React Modal
- **Score Tracking** and level progression
- **Timer Functionality** for time-based challenges

### Technical Highlights

- Clean component architecture with separation of concerns
- Functional components with React Hooks
- CSS modules for scoped styling
- Responsive design with mobile-first approach
- Accessibility features (ARIA labels, semantic HTML)
- Optimized performance with proper re-render control

## 🎯 Games Included

### 1. Emoji Game

Click each emoji only once without repeating to win. Tests memory and concentration skills.

- **Score Tracking**: Increases with each correct click
- **Win Condition**: Click all 12 emojis without repeating
- **Lose Condition**: Click the same emoji twice

### 2. Rock Paper Scissors

Classic game against the computer with score tracking.

- **Real-time Scoring**: +1 for win, -1 for loss, 0 for draw
- **Random Computer Choice**: Fair gameplay
- **Visual Feedback**: Display both choices and result

### 3. Memory Matrix

Progressive difficulty game testing spatial memory through 8 challenging levels.

- **8 Levels**: Increasing grid size and highlighted cells
- **Timed Highlights**: Memorize before time runs out
- **Progressive Difficulty**: Each level adds complexity

### 4. Card Flip Memory Game

Match all animal pairs before the 2-minute timer expires.

- **20 Cards**: 10 unique animal pairs
- **Timer Challenge**: Complete within 120 seconds
- **Flip Counter**: Track your moves
- **Win/Loss States**: Based on time and completion

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** (v14.0 or higher)
- **npm** (v6.0 or higher) or **yarn** (v1.22 or higher)

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd Games_web
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Start the development server**

```bash
npm start
# or
yarn start
```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
# or
yarn build
```

This creates an optimized production build in the `build/` folder.

## 📁 Project Structure

```
Games_web/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── Home/
│   │   │   ├── Home.jsx        # Landing page component
│   │   │   └── Home.css        # Home page styles
│   │   ├── EmojiGame/
│   │   │   ├── EmojiGame.jsx   # Emoji game logic
│   │   │   └── EmojiGame.css   # Emoji game styles
│   │   ├── RockPaperScissor/
│   │   │   ├── RockPaperScissor.jsx
│   │   │   └── RockPaperScissor.css
│   │   ├── MemoryMatrix/
│   │   │   ├── MemoryMatrix.jsx
│   │   │   └── MemoryMatrix.css
│   │   └── CardFlipMemoryGame/
│   │       ├── CardFlipMemoryGame.jsx
│   │       └── CardFlipMemoryGame.css
│   ├── App.jsx                 # Main app component with routing
│   ├── App.css                 # Global app styles
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── package.json
└── README.md
```

## 🛣️ Routes

| Route                    | Component          | Description                      |
| ------------------------ | ------------------ | -------------------------------- |
| `/`                      | Home               | Landing page with game selection |
| `/emoji-game`            | EmojiGame          | Memory-based emoji clicking game |
| `/rock-paper-scissor`    | RockPaperScissor   | Classic RPS against computer     |
| `/memory-matrix`         | MemoryMatrix       | Progressive spatial memory game  |
| `/card-flip-memory-game` | CardFlipMemoryGame | Time-based card matching game    |

## 🛠️ Technologies Used

| Technology                  | Purpose                                                          |
| --------------------------- | ---------------------------------------------------------------- |
| **React 18.2.0**            | UI library for building component-based interfaces               |
| **React Router DOM 6.20.0** | Client-side routing and navigation                               |
| **React Modal 3.16.1**      | Accessible modal dialog component                                |
| **React Icons 4.12.0**      | Icon library (BiArrowBack, CgClose)                              |
| **rc-progress 3.5.1**       | Progress bar visualization                                       |
| **CSS3**                    | Modern styling with gradients, animations, and responsive design |

## 💡 Key Concepts Demonstrated

### React Fundamentals

- ✅ Functional Components
- ✅ React Hooks (useState, useEffect)
- ✅ Props and State Management
- ✅ Event Handling
- ✅ Conditional Rendering
- ✅ List Rendering with Keys

### Advanced Concepts

- ✅ React Router (BrowserRouter, Routes, Route, useNavigate)
- ✅ Third-party Library Integration (React Modal)
- ✅ Timer Implementation with useEffect
- ✅ Game Logic and Algorithm Implementation
- ✅ Responsive Design with Media Queries
- ✅ Component Lifecycle Management

### Best Practices

- ✅ Clean Code Architecture
- ✅ Component Reusability
- ✅ Separation of Concerns (Logic + Styling)
- ✅ Semantic HTML
- ✅ Accessibility (data-testid, alt attributes)
- ✅ Performance Optimization

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 480px) {
  /* Optimized for phones */
}

/* Tablet */
@media (max-width: 768px) {
  /* Optimized for tablets */
}

/* Desktop */
@media (min-width: 769px) {
  /* Full desktop experience */
}
```

## 🎨 Design Features

- **Gradient Backgrounds**: Eye-catching color schemes for each game
- **Card UI**: Clean, modern card-based layouts
- **Smooth Animations**: CSS transitions and transforms
- **Hover Effects**: Interactive feedback on all clickable elements
- **Modal Dialogs**: Centered, accessible rule popups
- **Responsive Images**: Optimized for all screen sizes
- **Touch-Friendly**: Large buttons and touch targets for mobile

## 🧪 Testing

To run tests:

```bash
npm test
# or
yarn test
```

## 📦 Build and Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

### Deployment Options

**Netlify** (Recommended)

```bash
# 1. Build the project
npm run build

# 2. Deploy to Netlify
# Drag and drop the build folder to Netlify dashboard
```

**Vercel**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

**GitHub Pages**

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json
"homepage": "https://yourusername.github.io/games-web",
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

## 🚀 Performance Optimization

- **Code Splitting**: React Router handles automatic code splitting
- **Lazy Loading**: Components loaded on demand
- **Optimized Images**: Compressed and properly sized assets
- **Minimal Re-renders**: Proper state management to avoid unnecessary renders
- **CSS Optimization**: Scoped styles prevent conflicts

## 📝 Code Quality

### File Organization

- ✅ One component per file
- ✅ Co-located CSS files
- ✅ Clear naming conventions
- ✅ Logical folder structure

### Code Standards

- ✅ Consistent indentation (2 spaces)
- ✅ Meaningful variable names
- ✅ Comments for complex logic
- ✅ DRY (Don't Repeat Yourself) principle
- ✅ Modular and maintainable code

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Your Name**

- Portfolio: [your-portfolio.com](#)
- LinkedIn: [Your LinkedIn](#)
- GitHub: [@yourusername](#)
- Email: your.email@example.com

## 🙏 Acknowledgments

- React team for the amazing library
- React Router for seamless routing
- Icon libraries for beautiful icons
- Community for inspiration and support

## 📞 Support

For support, email your.email@example.com or create an issue in the repository.

## 🔮 Future Enhancements

- [ ] Add leaderboard functionality
- [ ] Implement difficulty levels
- [ ] Add sound effects and background music
- [ ] Add more games
- [ ] Implement user authentication
- [ ] Add social sharing features
- [ ] Create multiplayer mode
- [ ] Add animations between screens
- [ ] Implement PWA features
- [ ] Add dark mode toggle

---

⭐ If you found this project helpful, please give it a star!

**Built with ❤️ using React**
"react-scripts": "5.0.1"
}

```

## 🎮 Game Rules

### Emoji Game

- Click on each emoji only once
- Every correct click increases your score by 1
- If you click the same emoji twice, you lose
- Click all emojis without repeating to win

### Rock Paper Scissors

- Rock beats Scissor
- Paper beats Rock
- Scissor beats Paper
- Win: +1 point
- Draw: No change
- Lose: -1 point

### Memory Matrix

- A grid of size N x N will be displayed (N starts from 3)
- Randomly N cells will be highlighted for N seconds
- You cannot click during the highlight
- After N seconds, highlights disappear and you can click
- Click all the correct cells to proceed to the next level
- Clicking a wrong cell ends the game
- Complete all 8 levels to win

### Card Flip Memory Game

- All cards start face down
- Cards are shuffled at the beginning
- You have 2 minutes to find all matching pairs
- Only 2 cards can be flipped at a time
- If cards match, they stay open
- If cards don't match, they flip back after 2 seconds
- Find all pairs before time runs out to win

## 🎨 Design Highlights

- Beautiful gradient backgrounds for each game
- Card-based UI for game selection
- Smooth hover effects and animations
- Accessible modal dialogs
- Responsive grid layouts
- Visual feedback for user interactions

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: > 768px

## 🔧 Available Scripts

### `npm start`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`

Builds the app for production to the `build` folder

### `npm test`

Launches the test runner in interactive watch mode

## 📄 License

This project is an individual assessment project.

## 🙏 Acknowledgments

- Images and assets from CCBPTech
- Built with Create React App
- React community for excellent documentation

---

**Enjoy playing! 🎮🎉**
```
