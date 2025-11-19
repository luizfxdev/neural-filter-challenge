interface AnimatedButtonProps {
  onClick: () => void;
  text: string;
  disabled?: boolean;
}

const AnimatedButton = ({ onClick, text, disabled = false }: AnimatedButtonProps) => {
  return (
    <div className="relative inline-block mx-3">
      {' '}
      {/* Adicione margem horizontal */}
      <button
        onClick={onClick}
        disabled={disabled}
        className={`
          relative w-44 h-14 cursor-pointer bg-transparent border border-neural-primary/50
          transition-all duration-1000 ease-in-out
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-neural-primary/20'}
        `}
      >
        <svg
          width="180"
          height="60"
          viewBox="0 0 180 60"
          className="absolute left-0 top-0 pointer-events-none"
        >
          <polyline
            points="179,1 179,59 1,59 1,1 179,1"
            className="fill-none stroke-white/30"
            style={{
              strokeDasharray: '150 480',
              strokeDashoffset: '150',
              transition: 'stroke-dashoffset 1s ease-in-out',
            }}
          />
          <polyline
            points="179,1 179,59 1,59 1,1 179,1"
            className="fill-none stroke-neural-primary animate-button-line"
            style={{
              strokeDasharray: '150 480',
              strokeDashoffset: '150',
            }}
          />
        </svg>
        <span className="text-white text-lg font-light tracking-wider">{text}</span>
      </button>
      <style>{`
        .animate-button-line {
          animation: none;
        }
        button:hover .animate-button-line {
          stroke-dashoffset: -480;
          transition: stroke-dashoffset 1s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default AnimatedButton;
