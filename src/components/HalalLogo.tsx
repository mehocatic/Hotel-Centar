const HalalLogo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <div className="relative">
        <svg
          width="60"
          height="60"
          viewBox="0 0 60 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          {/* Outer circle */}
          <circle
            cx="30"
            cy="30"
            r="28"
            stroke="#E0B44C"
            strokeWidth="2"
            fill="none"
          />
          {/* Inner star/ornament */}
          <path
            d="M30 10L32.5 22.5L42 18L35 27.5L47 30L35 32.5L42 42L32.5 35L30 50L27.5 35L18 42L25 32.5L13 30L25 27.5L18 18L27.5 22.5L30 10Z"
            fill="#E0B44C"
            opacity="0.9"
          />
          {/* Text */}
          <text
            x="30"
            y="38"
            textAnchor="middle"
            fill="#E0B44C"
            fontSize="10"
            fontWeight="bold"
            fontFamily="serif"
          >
            HALAL
          </text>
        </svg>
      </div>
    </div>
  );
};

export default HalalLogo;
