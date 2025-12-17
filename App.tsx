
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Pokemon, GameState, Difficulty } from './types';
import { fetchPokemonData, fetchRandomWrongNames } from './services/pokeService';
import PokemonImage from './components/PokemonImage';
import ChoiceButton from './components/ChoiceButton';
import { Trophy, RefreshCw, ChevronRight, Volume2, VolumeX, Settings2, Clock } from 'lucide-react';
import { Howl } from 'howler';

const DIFFICULTY_CONFIG = {
  Easy: { maxId: 151, choices: 4, time: 15 },
  Medium: { maxId: 493, choices: 4, time: 10 },
  Hard: { maxId: 1025, choices: 6, time: 5 }
};

const BackgroundBubbles: React.FC = () => {
  const bubbles = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: `${20 + Math.random() * 60}px`,
      duration: `${10 + Math.random() * 15}s`,
      delay: `${Math.random() * 10}s`,
      drift: `${(Math.random() - 0.5) * 100}px`
    }));
  }, []);

  return (
    <div className="bubbles-container" aria-hidden="true">
      {bubbles.map(b => (
        <div
          key={b.id}
          className="bubble"
          style={{
            '--left': b.left,
            '--size': b.size,
            '--duration': b.duration,
            '--drift': b.drift,
            animationDelay: b.delay,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentPokemon: null,
    options: [],
    score: 0,
    isRevealed: false,
    isCatching: false,
    isLoading: true,
    message: "Who's that Pokémon?",
    errorIds: [],
    difficulty: 'Easy',
    timeLeft: DIFFICULTY_CONFIG['Easy'].time
  });

  const [isMuted, setIsMuted] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Initialize sounds
  const sounds = useMemo(() => ({
    correct: new Howl({
      src: ['https://cdn.pixabay.com/audio/2021/08/04/audio_bbd13043c9.mp3'], 
      volume: 0.5
    }),
    wrong: new Howl({
      src: ['https://cdn.pixabay.com/audio/2022/03/10/audio_c35058079e.mp3'], 
      volume: 0.4
    }),
    reveal: new Howl({
      src: ['https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3'], 
      volume: 0.5
    }),
    timeout: new Howl({
      src: ['https://cdn.pixabay.com/audio/2021/08/04/audio_069176f9d6.mp3'],
      volume: 0.3
    }),
    catch: new Howl({
      src: ['https://cdn.pixabay.com/audio/2022/01/18/audio_d0a13f69d2.mp3'],
      volume: 0.4
    })
  }), []);

  const loadNewRound = useCallback(async (forcedDifficulty?: Difficulty) => {
    const activeDifficulty = forcedDifficulty || gameState.difficulty;
    const config = DIFFICULTY_CONFIG[activeDifficulty];
    
    if (timerRef.current) clearInterval(timerRef.current);

    // Stop all lingering celebratory or catch sounds
    sounds.reveal.stop();
    sounds.correct.stop();
    sounds.catch.stop();
    sounds.timeout.stop();

    setGameState(prev => ({ 
      ...prev, 
      isLoading: true, 
      isRevealed: false, 
      isCatching: false,
      message: "Who's that Pokémon?", 
      errorIds: [],
      difficulty: activeDifficulty,
      timeLeft: config.time
    }));
    
    try {
      const randomId = Math.floor(Math.random() * config.maxId) + 1;
      const pokemon = await fetchPokemonData(randomId);
      const wrongNames = await fetchRandomWrongNames(config.choices - 1, randomId, config.maxId);
      
      const allOptions = [pokemon.name, ...wrongNames].sort(() => Math.random() - 0.5);
      
      setGameState(prev => ({
        ...prev,
        currentPokemon: pokemon,
        options: allOptions,
        isLoading: false
      }));
    } catch (error) {
      console.error(error);
      setGameState(prev => ({ ...prev, message: "Oops! PokeAPI is resting. Retrying...", isLoading: false }));
      setTimeout(() => loadNewRound(activeDifficulty), 3000);
    }
  }, [gameState.difficulty, sounds]);

  useEffect(() => {
    loadNewRound();
  }, []);

  // Timer logic
  useEffect(() => {
    if (!gameState.isLoading && !gameState.isRevealed && !gameState.isCatching && gameState.currentPokemon) {
      timerRef.current = window.setInterval(() => {
        setGameState(prev => {
          if (prev.timeLeft <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            if (!isMuted) sounds.timeout.play();
            return {
              ...prev,
              timeLeft: 0,
              isRevealed: true,
              message: `Too slow! It was ${prev.currentPokemon?.name}!`
            };
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState.isLoading, gameState.isRevealed, gameState.isCatching, gameState.currentPokemon, isMuted, sounds.timeout]);

  const handleGuess = async (guess: string) => {
    if (gameState.isRevealed || gameState.isCatching) return;

    if (gameState.currentPokemon?.name === guess) {
      if (timerRef.current) clearInterval(timerRef.current);
      
      // Start catch animation
      setGameState(prev => ({ ...prev, isCatching: true, message: "Catching..." }));
      if (!isMuted) sounds.catch.play();

      // Wait for catch sequence (1.5s total to match throw + shake)
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (!isMuted) {
        sounds.correct.play();
        sounds.reveal.play();
      }
      
      setGameState(prev => ({
        ...prev,
        isCatching: false,
        isRevealed: true,
        score: prev.score + 1,
        message: `It's ${guess}! Great job!`
      }));
    } else {
      if (!isMuted) {
        sounds.wrong.play();
      }
      setGameState(prev => ({
        ...prev,
        errorIds: [...prev.errorIds, guess],
        message: "Not quite! Try again!"
      }));
    }
  };

  const resetScore = () => {
    setGameState(prev => ({ ...prev, score: 0 }));
    loadNewRound();
  };

  const changeDifficulty = (newDiff: Difficulty) => {
    if (newDiff === gameState.difficulty) return;
    loadNewRound(newDiff);
  };

  const timerPercentage = (gameState.timeLeft / DIFFICULTY_CONFIG[gameState.difficulty].time) * 100;

  if (gameState.isLoading && !gameState.currentPokemon) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-yellow-100">
        <BackgroundBubbles />
        <div className="animate-bounce mb-4">
          <div className="w-16 h-16 bg-red-500 rounded-full border-4 border-black relative overflow-hidden flex items-center justify-center">
            <div className="absolute top-0 w-full h-1/2 bg-red-500"></div>
            <div className="absolute bottom-0 w-full h-1/2 bg-white"></div>
            <div className="absolute w-full h-1 bg-black"></div>
            <div className="absolute w-4 h-4 bg-white border-2 border-black rounded-full z-10"></div>
          </div>
        </div>
        <p className="text-2xl font-bold text-gray-700 text-center px-4">Loading Pokémon...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-lg mx-auto p-4 flex flex-col items-center relative">
      <BackgroundBubbles />
      
      {/* Poki Poko Logo */}
      <div className="mb-4 mt-2 flex flex-col items-center select-none" aria-hidden="true">
         <h1 className="text-5xl font-bold tracking-tight text-yellow-400 drop-shadow-[0_4px_0_rgba(59,130,246,1)] italic">
           POKI <span className="text-white drop-shadow-[0_4px_0_rgba(239,68,68,1)]">POKO</span>
         </h1>
      </div>

      {/* Header / Scoreboard */}
      <header className="w-full flex justify-between items-center mb-6 bg-white rounded-3xl p-4 shadow-md border-b-4 border-gray-200 relative z-10">
        <div className="flex items-center gap-2" aria-live="polite">
          <Trophy className="text-yellow-500" size={24} aria-hidden="true" />
          <span className="text-xl font-bold text-gray-700">Score: {gameState.score}</span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Dedicated Sound Toggle Button */}
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-all font-bold text-sm border-2 ${
              isMuted 
                ? 'bg-red-50 border-red-200 text-red-500 hover:bg-red-100' 
                : 'bg-green-50 border-green-200 text-green-600 hover:bg-green-100'
            }`}
            aria-label={isMuted ? "Unmute sounds" : "Mute sounds"}
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            <span className="hidden sm:inline uppercase">{isMuted ? 'Muted' : 'Sound'}</span>
          </button>

          {/* Reset Button */}
          <button 
            onClick={resetScore}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
            aria-label="Reset game score and load new Pokémon"
            title="Reset Game"
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </header>

      {/* Difficulty Selector */}
      <div className="w-full flex bg-white/50 p-1 rounded-2xl mb-4 shadow-sm border border-black/5 relative z-10" role="radiogroup" aria-label="Difficulty level">
        {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map((d) => {
          const isSelected = gameState.difficulty === d;
          return (
            <button
              key={d}
              onClick={() => changeDifficulty(d)}
              role="radio"
              aria-checked={isSelected}
              aria-label={`Set difficulty to ${d}`}
              className={`flex-1 py-2 px-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                isSelected 
                  ? 'bg-blue-500 text-white shadow-lg scale-105 ring-4 ring-blue-300 ring-opacity-50 animate-difficulty-select' 
                  : 'text-blue-600 hover:bg-white/50'
              }`}
            >
              {d}
            </button>
          );
        })}
      </div>

      {/* Timer Bar */}
      {!gameState.isLoading && (
        <div className="w-full mb-6 relative z-10">
          <div className="flex justify-between items-center mb-1 px-2">
            <div className="flex items-center gap-1 text-gray-600 font-bold text-sm">
              <Clock size={14} className={gameState.timeLeft < 4 ? 'text-red-500 animate-pulse' : ''} aria-hidden="true" />
              <span className={gameState.timeLeft < 4 ? 'text-red-500' : ''}>TIME</span>
            </div>
            <span className={`text-sm font-bold ${gameState.timeLeft < 4 ? 'text-red-500' : 'text-gray-600'}`} aria-live="polite">
              {gameState.timeLeft}s
            </span>
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden border border-white shadow-inner" role="progressbar" aria-valuenow={gameState.timeLeft} aria-valuemin={0} aria-valuemax={DIFFICULTY_CONFIG[gameState.difficulty].time}>
            <div 
              className={`h-full transition-all duration-1000 ease-linear ${
                gameState.timeLeft < 4 ? 'bg-red-500' : 'bg-green-400'
              }`}
              style={{ width: `${timerPercentage}%` }}
            />
          </div>
        </div>
      )}

      {/* Main Game Area */}
      <main className="w-full flex-grow flex flex-col items-center relative z-10">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-6 text-center drop-shadow-sm min-h-[4rem] flex items-center" aria-live="assertive">
          {gameState.message}
        </h1>

        {gameState.currentPokemon && (
          <PokemonImage 
            image={gameState.currentPokemon.image} 
            name={gameState.currentPokemon.name}
            isRevealed={gameState.isRevealed}
            isCatching={gameState.isCatching}
          />
        )}

        {/* Options Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mt-auto mb-4`} role="group" aria-label="Answer options">
          {gameState.options.map((option, index) => (
            <ChoiceButton
              key={`${option}-${index}`}
              name={option}
              onClick={() => handleGuess(option)}
              disabled={gameState.isRevealed || gameState.isCatching || gameState.errorIds.includes(option)}
              isCorrect={gameState.currentPokemon?.name === option}
              isRevealed={gameState.isRevealed}
              isWrong={gameState.errorIds.includes(option)}
            />
          ))}
        </div>

        {/* Next Button */}
        {gameState.isRevealed && (
          <button
            onClick={() => loadNewRound()}
            aria-label="Load next Pokémon"
            className="w-full py-5 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-2xl text-2xl font-bold shadow-xl flex items-center justify-center gap-2 animate-pulse border-b-4 border-yellow-600 mb-4"
          >
            NEXT POKÉMON <ChevronRight size={28} aria-hidden="true" />
          </button>
        )}
      </main>

      {/* Footer Branding */}
      <footer className="mt-2 text-gray-400 font-semibold text-xs flex items-center gap-1 relative z-10">
        <Settings2 size={12} aria-hidden="true" />
        {gameState.difficulty} Mode: 1 - {DIFFICULTY_CONFIG[gameState.difficulty].maxId}
      </footer>
    </div>
  );
};

export default App;
