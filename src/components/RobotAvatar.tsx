"use client";

interface RobotAvatarProps {
  isTalking: boolean;
  size?: "sm" | "md" | "lg";
}

export default function RobotAvatar({ isTalking, size = "lg" }: RobotAvatarProps) {
  const sizeClasses = {
    sm: "w-24 h-24",
    md: "w-32 h-32",
    lg: "w-48 h-48",
  };

  const headSize = {
    sm: 80,
    md: 110,
    lg: 160,
  };

  return (
    <div className={`relative ${sizeClasses[size]} animate-float`}>
      {/* Glow effect behind robot */}
      <div
        className={`absolute inset-0 rounded-full blur-xl transition-all duration-300 ${
          isTalking 
            ? "bg-primary-500/50 animate-pulse-glow" 
            : "bg-primary-600/30"
        }`}
      />
      
      {/* Robot SVG */}
      <svg
        viewBox="0 0 200 200"
        className="relative z-10 drop-shadow-2xl"
        style={{ width: headSize[size], height: headSize[size] }}
      >
        {/* Antenna */}
        <g className="antenna">
          <line
            x1="100"
            y1="25"
            x2="100"
            y2="8"
            stroke="#60a5fa"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle
            cx="100"
            cy="6"
            r="6"
            fill="#3b82f6"
            className={isTalking ? "animate-pulse" : ""}
          />
        </g>

        {/* Head */}
        <rect
          x="35"
          y="25"
          width="130"
          height="110"
          rx="20"
          fill="url(#headGradient)"
          stroke="#60a5fa"
          strokeWidth="3"
        />

        {/* Face plate */}
        <rect
          x="50"
          y="40"
          width="100"
          height="80"
          rx="12"
          fill="#1e293b"
          stroke="#475569"
          strokeWidth="2"
        />

        {/* Left eye */}
        <g className="left-eye">
          <ellipse
            cx="75"
            cy="70"
            rx="15"
            ry="18"
            fill="#0f172a"
            stroke="#60a5fa"
            strokeWidth="2"
          />
          <ellipse
            cx="75"
            cy="70"
            rx="8"
            ry="10"
            fill="#3b82f6"
            className={isTalking ? "animate-pulse" : ""}
          />
          <ellipse cx="78" cy="67" rx="3" ry="4" fill="#93c5fd" />
        </g>

        {/* Right eye */}
        <g className="right-eye">
          <ellipse
            cx="125"
            cy="70"
            rx="15"
            ry="18"
            fill="#0f172a"
            stroke="#60a5fa"
            strokeWidth="2"
          />
          <ellipse
            cx="125"
            cy="70"
            rx="8"
            ry="10"
            fill="#3b82f6"
            className={isTalking ? "animate-pulse" : ""}
          />
          <ellipse cx="128" cy="67" rx="3" ry="4" fill="#93c5fd" />
        </g>

        {/* Mouth */}
        <g className="mouth">
          <rect
            x="70"
            y="95"
            width="60"
            height="16"
            rx="8"
            fill="#0f172a"
            stroke="#475569"
            strokeWidth="2"
          />
          {/* Animated mouth interior */}
          <rect
            x="75"
            y="98"
            width="50"
            height="10"
            rx="5"
            fill="#3b82f6"
            className={isTalking ? "animate-mouth-moving origin-center" : ""}
            style={{
              transformOrigin: "center",
              transform: isTalking ? undefined : "scaleY(0.3)",
            }}
          />
          {/* Mouth glow when talking */}
          {isTalking && (
            <rect
              x="75"
              y="98"
              width="50"
              height="10"
              rx="5"
              fill="#60a5fa"
              opacity="0.5"
              className="animate-pulse"
            />
          )}
        </g>

        {/* Ear panels */}
        <rect
          x="20"
          y="55"
          width="20"
          height="40"
          rx="5"
          fill="url(#headGradient)"
          stroke="#60a5fa"
          strokeWidth="2"
        />
        <rect
          x="160"
          y="55"
          width="20"
          height="40"
          rx="5"
          fill="url(#headGradient)"
          stroke="#60a5fa"
          strokeWidth="2"
        />

        {/* Speaker grills on ears */}
        <g className="ear-grills" stroke="#475569" strokeWidth="1">
          <line x1="25" y1="62" x2="35" y2="62" />
          <line x1="25" y1="68" x2="35" y2="68" />
          <line x1="25" y1="74" x2="35" y2="74" />
          <line x1="25" y1="80" x2="35" y2="80" />
          <line x1="25" y1="86" x2="35" y2="86" />
          
          <line x1="165" y1="62" x2="175" y2="62" />
          <line x1="165" y1="68" x2="175" y2="68" />
          <line x1="165" y1="74" x2="175" y2="74" />
          <line x1="165" y1="80" x2="175" y2="80" />
          <line x1="165" y1="86" x2="175" y2="86" />
        </g>

        {/* Neck */}
        <rect
          x="80"
          y="135"
          width="40"
          height="20"
          fill="url(#headGradient)"
          stroke="#60a5fa"
          strokeWidth="2"
        />

        {/* Neck segments */}
        <line x1="80" y1="142" x2="120" y2="142" stroke="#475569" strokeWidth="1" />
        <line x1="80" y1="148" x2="120" y2="148" stroke="#475569" strokeWidth="1" />

        {/* Body top */}
        <path
          d="M60 155 L140 155 L150 175 L50 175 Z"
          fill="url(#headGradient)"
          stroke="#60a5fa"
          strokeWidth="2"
        />

        {/* Chest indicator lights */}
        <circle
          cx="85"
          cy="165"
          r="4"
          fill={isTalking ? "#22c55e" : "#475569"}
          className={isTalking ? "animate-pulse" : ""}
        />
        <circle
          cx="100"
          cy="165"
          r="4"
          fill={isTalking ? "#3b82f6" : "#475569"}
          className={isTalking ? "animate-pulse" : ""}
        />
        <circle
          cx="115"
          cy="165"
          r="4"
          fill={isTalking ? "#22c55e" : "#475569"}
          className={isTalking ? "animate-pulse" : ""}
        />

        {/* Gradients */}
        <defs>
          <linearGradient id="headGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
