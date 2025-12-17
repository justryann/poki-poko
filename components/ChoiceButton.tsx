import React from 'react';

interface ChoiceButtonProps {
  name: string;
  onClick: () => void;
  disabled: boolean;
  isCorrect: boolean;
  isRevealed: boolean;
  isWrong: boolean;
}

const ChoiceButton: React.FC<ChoiceButtonProps> = ({ 
  name, 
  onClick, 
  disabled, 
  isCorrect, 
  isRevealed,
  isWrong
}) => {
  let bgColor = 'bg-blue-500 hover:bg-blue-600';
  let animation = '';

  if (isRevealed && isCorrect) {
    bgColor = 'bg-green-500';
    animation = 'animate-glow z-20';
  } else if (isWrong) {
    bgColor = 'bg-red-400';
    animation = 'animate-shake';
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={isRevealed ? `${name} is ${isCorrect ? 'correct' : 'incorrect'}` : `Guess ${name}`}
      className={`
        w-full py-4 px-6 rounded-2xl text-white text-xl font-bold shadow-lg 
        transition-all transform active:scale-95 border-b-4 border-black/20
        disabled:opacity-80 disabled:cursor-not-allowed
        ${bgColor} ${animation}
      `}
    >
      {name}
    </button>
  );
};

export default ChoiceButton;