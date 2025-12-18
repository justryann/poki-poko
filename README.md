# 🎮 POKI POKO

<div align="center">

**A fun and addictive "Who's that Pokémon?" guessing game built with React and TypeScript**

🎯 Test your Pokémon knowledge • ⏱️ Beat the clock • 🏆 Score high!

</div>

---

## 📖 About

Poki Poko is an interactive web-based game that challenges players to identify Pokémon from their silhouettes before time runs out. Inspired by the classic "Who's that Pokémon?" segment from the anime series, this game features multiple difficulty levels, sound effects, and a smooth catching animation when you guess correctly!

## ✨ Features

- 🎭 **Silhouette Guessing**: Identify Pokémon from their shadowy forms
- ⏱️ **Timed Challenges**: Race against the clock with dynamic countdowns
- 🎚️ **Three Difficulty Levels**:
  - **Easy**: Gen 1 Pokémon (1-151) • 4 choices • 5 seconds
  - **Medium**: Gen 1-4 Pokémon (1-493) • 4 choices • 4 seconds
  - **Hard**: Gen 1-9 Pokémon (1-1025) • 6 choices • 3 seconds
- 🎵 **Sound Effects**: Immersive audio feedback (with mute option)
- ⚡ **Pokéball Catching Animation**: Satisfying capture sequence on correct answers
- 📊 **Score Tracking**: Keep track of your correct guesses
- 🎨 **Beautiful UI**: Animated bubbles background and smooth transitions
- 📱 **Responsive Design**: Play on desktop, tablet, or mobile
- ♿ **Accessible**: ARIA labels and keyboard navigation support

## 🛠️ Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Howler.js** - Audio management
- **Lucide React** - Beautiful icons
- **Tailwind CSS** - Utility-first styling
- **PokeAPI** - Pokémon data source

## 📦 Installation

### Prerequisites

- Node.js 20.19.0+ or 22.12.0+
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Saas App/kemon/poki poko"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional)
   ```bash
   # Create .env.local file if needed
   cp .env.example .env.local
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   Navigate to http://localhost:3000
   ```

## 🎮 How to Play

1. **Select Difficulty**: Choose Easy, Medium, or Hard mode
2. **Observe the Silhouette**: A shadowy Pokémon image appears
3. **Beat the Timer**: You have 3-5 seconds depending on difficulty
4. **Make Your Guess**: Click one of the multiple-choice options
5. **Watch the Catch**: Correct answers trigger a Pokéball animation
6. **Keep Playing**: Your score increases with each correct answer
7. **Reset Anytime**: Click the refresh button to start over

## 🎯 Game Mechanics

### Scoring
- +1 point for each correct guess
- Wrong answers are marked but don't end the round
- Time-out reveals the answer with no points

### Sound Effects
- ✅ Correct guess sound
- ❌ Wrong guess sound
- 🎾 Pokéball throw and catch
- ⏰ Time-out alert
- 🔊 Toggle mute/unmute anytime

### Timer System
- Visual progress bar shows remaining time
- Turns red and pulses when under 4 seconds
- Auto-reveals answer when time expires

## 📂 Project Structure

```
poki poko/
├── App.tsx                 # Main game component
├── index.tsx              # App entry point
├── types.ts               # TypeScript interfaces
├── components/
│   ├── PokemonImage.tsx   # Silhouette & reveal component
│   └── ChoiceButton.tsx   # Answer option buttons
├── services/
│   └── pokeService.ts     # PokeAPI integration
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Dependencies
└── index.html             # HTML template
```

## 🚀 Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## 🎨 Customization

### Modify Difficulty Settings
Edit the `DIFFICULTY_CONFIG` object in [App.tsx](App.tsx):
```typescript
const DIFFICULTY_CONFIG = {
  Easy: { maxId: 151, choices: 4, time: 5 },
  Medium: { maxId: 493, choices: 4, time: 4 },
  Hard: { maxId: 1025, choices: 6, time: 3 }
};
```

### Change Sound Effects
Replace sound URLs in the `sounds` object in [App.tsx](App.tsx).

## 🐛 Troubleshooting

### TypeScript Errors
```bash
# Restart TypeScript server in VS Code
Ctrl+Shift+P → "TypeScript: Restart TS Server"
```

### Missing Dependencies
```bash
npm install --save-dev @types/react @types/react-dom @types/howler
```

### Port Already in Use
Change the port in [vite.config.ts](vite.config.ts):
```typescript
server: { port: 3001 }
```

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **PokéAPI** - Free RESTful Pokémon API
- **Nintendo/Game Freak** - Pokémon franchise
- Sound effects from Pixabay and Mixkit
- Icons by Lucide

## 👨‍💻 Contributing

Contributions, issues, and feature requests are welcome!

---

<div align="center">

**Made with ❤️ and ☕**

*Gotta guess 'em all!*

</div>
