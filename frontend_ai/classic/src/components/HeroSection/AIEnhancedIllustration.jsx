import React from 'react';

function AIEnhancedIllustration() {
  return (
    <svg width="600" height="400" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* Define gradients for more sophisticated look */}
        <linearGradient id="robotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EC4186" />
          <stop offset="100%" stopColor="#d63577" />
        </linearGradient>
        <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EE544A" />
          <stop offset="100%" stopColor="#d94a40" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Animated background particles */}
      {[...Array(15)].map((_, i) => (
        <circle
          key={i}
          cx={Math.random() * 600}
          cy={Math.random() * 400}
          r={Math.random() * 3 + 1}
          fill="white"
          opacity={Math.random() * 0.4 + 0.2}
        >
          <animate
            attributeName="opacity"
            values="0.2;0.8;0.2"
            dur={`${Math.random() * 3 + 2}s`}
            repeatCount="indefinite"
            begin={Math.random() * 2}
          />
        </circle>
      ))}

      {/* Main robot figure with enhanced styling */}
      {/* Robot head with gradient */}
      <circle cx="300" cy="150" r="60" fill="url(#robotGradient)" filter="url(#glow)" />

      {/* Animated eyes */}
      <circle cx="280" cy="130" r="10" fill="white" />
      <circle cx="320" cy="130" r="10" fill="white" />
      <circle cx="280" cy="130" r="5" fill="#EE544A">
        <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="320" cy="130" r="5" fill="#EE544A">
        <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite" />
      </circle>

      {/* Pulsing light from eyes */}
      <circle cx="280" cy="130" r="15" fill="#EC4186" opacity="0.3">
        <animate attributeName="r" values="15;20;15" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0.1;0.3" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="320" cy="130" r="15" fill="#EC4186" opacity="0.3">
        <animate attributeName="r" values="15;20;15" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0.1;0.3" dur="2s" repeatCount="indefinite" />
      </circle>

      {/* Robot body with gradient */}
      <rect x="250" y="210" width="100" height="100" fill="url(#robotGradient)" rx="10" filter="url(#glow)" />

      {/* Animated arms with independent movement */}
      <rect x="220" y="220" width="30" height="80" fill="url(#robotGradient)" rx="5">
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 235 260; 15 235 260; 0 235 260; -5 235 260; 0 235 260"
          dur="4s"
          repeatCount="indefinite"
        />
      </rect>
      <rect x="350" y="220" width="30" height="80" fill="url(#robotGradient)" rx="5">
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 365 260; -15 365 260; 0 365 260; 5 365 260; 0 365 260"
          dur="4s"
          repeatCount="indefinite"
        />
      </rect>

      {/* Animated circuit patterns on robot */}
      <path d="M260,220 Q280,210 300,220 T340,220" stroke="white" stroke-width="1.5" fill="none">
        <animate attributeName="d"
          values="M260,220 Q280,210 300,220 T340,220;M260,225 Q280,215 300,225 T340,225;M260,220 Q280,210 300,220 T340,220"
          dur="3s"
          repeatCount="indefinite" />
      </path>
      <path d="M260,250 Q280,240 300,250 T340,250" stroke="white" stroke-width="1.5" fill="none">
        <animate attributeName="d"
          values="M260,250 Q280,240 300,250 T340,250;M260,255 Q280,245 300,255 T340,255;M260,250 Q280,240 300,250 T340,250"
          dur="3.5s"
          repeatCount="indefinite" />
      </path>

      {/* AI Brain with enhanced animation */}
      <circle cx="150" cy="100" r="40" fill="url(#brainGradient)" opacity="0.8" filter="url(#glow)" />

      {/* Animated neural pathways */}
      <path d="M130,90 Q150,70 170,90 T210,90" stroke="white" stroke-width="2" fill="none">
        <animate attributeName="d"
          values="M130,90 Q150,70 170,90 T210,90;M130,85 Q150,65 170,85 T210,85;M130,90 Q150,70 170,90 T210,90"
          dur="4s"
          repeatCount="indefinite" />
      </path>
      <path d="M130,110 Q150,130 170,110 T210,110" stroke="white" stroke-width="2" fill="none">
        <animate attributeName="d"
          values="M130,110 Q150,130 170,110 T210,110;M130,115 Q150,135 170,115 T210,115;M130,110 Q150,130 170,110 T210,110"
          dur="4.5s"
          repeatCount="indefinite" />
      </path>

      {/* Pulsing dots in the brain */}
      <circle cx="140" cy="95" r="3" fill="white" opacity="0.8">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="160" cy="105" r="2.5" fill="white" opacity="0.8">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="1.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="150" cy="100" r="2" fill="white" opacity="0.8">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="1.2s" repeatCount="indefinite" />
      </circle>

      {/* Animated neural network connections */}
      <line x1="150" y1="100" x2="280" y2="150" stroke="#EC4186" stroke-width="1.5" opacity="0.6">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2.5s" repeatCount="indefinite" />
        <animate attributeName="stroke-width" values="1.5;2.5;1.5" dur="2.5s" repeatCount="indefinite" />
      </line>
      <line x1="300" y1="150" x2="400" y2="100" stroke="#38124A" stroke-width="1.5" opacity="0.6">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2.8s" repeatCount="indefinite" />
        <animate attributeName="stroke-width" values="1.5;2.5;1.5" dur="2.8s" repeatCount="indefinite" />
      </line>
      <line x1="400" y1="100" x2="480" y2="180" stroke="#EE544A" stroke-width="1.5" opacity="0.6">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
        <animate attributeName="stroke-width" values="1.5;2.5;1.5" dur="3s" repeatCount="indefinite" />
      </line>

      {/* Animated floating tech elements */}
      <g transform="translate(480, 80)">
        <circle r="15" fill="#EE544A" opacity="0.7" />
        <path d="M-8,-8 L8,8 M8,-8 L-8,8" stroke="white" strokeWidth="2" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 0,-30; 0,0"
          dur="5s"
          repeatCount="indefinite"
        />
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 0 0; 90 0 0; 180 0 0; 270 0 0; 360 0 0"
          dur="8s"
          repeatCount="indefinite"
        />
      </g>

      <g transform="translate(520, 60)">
        <rect x="-8" y="-8" width="16" height="16" fill="#EC4186" opacity="0.7" rx="2" />
        <path d="M-6,-2 L-2,-2 L-2,2 L2,2 L2,6" stroke="white" strokeWidth="1.5" fill="none" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; -20,0; 0,0"
          dur="6s"
          repeatCount="indefinite"
        />
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 0 0; 45 0 0; 90 0 0; 135 0 0; 180 0 0; 225 0 0; 270 0 0; 315 0 0; 360 0 0"
          dur="10s"
          repeatCount="indefinite"
        />
      </g>

      <g transform="translate(450, 120)">
        <circle r="10" fill="#38124A" opacity="0.7" />
        <circle r="6" fill="#EC4186" opacity="0.9" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 10,-15; 0,0"
          dur="7s"
          repeatCount="indefinite"
        />
        <animate attributeName="r" values="10;12;10" dur="3s" repeatCount="indefinite" />
      </g>

      {/* Code brackets with animation */}
      <path d="M50,200 L60,190 L60,210 Z" fill="white" opacity="0.8" filter="url(#glow)">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="4s" repeatCount="indefinite" />
      </path>
      <path d="M540,200 L530,190 L530,210 Z" fill="white" opacity="0.8" filter="url(#glow)">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="4s" repeatCount="indefinite" />
      </path>

      {/* Floating binary code */}
      {['1', '0', '1', '0', '1', '1', '0', '1'].map((bit, i) => (
        <text
          key={i}
          x={50 + i * 20}
          y={350}
          fill="white"
          fontSize="16"
          opacity="0.7"
          fontFamily="monospace"
        >
          {bit}
        </text>
      ))}

      {/* Animated binary stream */}
      <text x="50" y="350" fill="white" fontSize="16" opacity="0.7" fontFamily="monospace">
        <animate attributeName="x" values="50;550;50" dur="20s" repeatCount="indefinite" />
        10101010101010101010101010101010101010101010101010
      </text>
    </svg>
  );
}

export default AIEnhancedIllustration;