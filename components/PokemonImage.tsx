
import React from 'react';

interface PokemonImageProps {
  image: string;
  name: string;
  isRevealed: boolean;
  isCatching?: boolean;
}

const PokeballIcon: React.FC = () => (
  <svg viewBox="0 0 100 100" className="w-24 h-24 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 drop-shadow-2xl">
    <circle cx="50" cy="50" r="46" fill="white" stroke="black" strokeWidth="6" />
    <path d="M4.5,50 a45.5,45.5 0 0,1 91,0 h-91" fill="#ef4444" stroke="black" strokeWidth="6" />
    <circle cx="50" cy="50" r="14" fill="white" stroke="black" strokeWidth="6" />
    <circle cx="50" cy="50" r="7" fill="none" stroke="black" strokeWidth="2" />
    <line x1="4.5" y1="50" x2="95.5" y2="50" stroke="black" strokeWidth="6" />
  </svg>
);

const PokemonImage: React.FC<PokemonImageProps> = ({ image, name, isRevealed, isCatching }) => {
  return (
    <div 
      className="relative w-64 h-64 md:w-80 md:h-80 mx-auto rounded-full pokemon-image-container flex items-center justify-center p-8 mb-8 border-8 border-white shadow-xl overflow-hidden"
      role="img"
      aria-label={isRevealed ? `Revealed Pokémon: ${name}` : "Hidden Pokémon silhouette"}
    >
      <img
        src={image}
        alt={isRevealed ? name : "Hidden Pokémon silhouette"}
        className={`w-full h-full object-contain transition-all duration-500 pointer-events-none ${
          isRevealed 
            ? 'pokemon-reveal animate-bounce' 
            : isCatching 
              ? 'pokemon-silhouette animate-catch-shrink' 
              : 'pokemon-silhouette'
        }`}
      />
      
      {isCatching && (
        <div className="animate-pokeball-throw">
           <div className="animate-pokeball-shake">
              <PokeballIcon />
           </div>
        </div>
      )}

      {!isRevealed && !isCatching && (
         <div 
           className="absolute -top-4 -right-4 bg-red-500 text-white rounded-full p-3 font-bold text-xl shadow-lg border-4 border-white z-10"
           aria-hidden="true"
         >
           ?
         </div>
      )}
    </div>
  );
};

export default PokemonImage;
