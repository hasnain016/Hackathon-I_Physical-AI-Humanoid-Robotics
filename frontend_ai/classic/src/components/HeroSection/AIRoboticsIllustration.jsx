import React from 'react';

function AIRoboticsIllustration() {
  return (
    <svg width="600" height="400" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="400" fill="#91ADC8" />

      {/* Animated background elements */}
      <circle cx="100" cy="100" r="4" fill="#EC4186" opacity="0.6">
        <animate attributeName="r" values="4;6;4" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="500" cy="300" r="3" fill="#38124A" opacity="0.5">
        <animate attributeName="cy" values="300;310;300" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="450" cy="80" r="2" fill="#EE544A" opacity="0.7">
        <animate attributeName="cx" values="450;460;450" dur="5s" repeatCount="indefinite" />
      </circle>

      {/* Robot head with animated eyes */}
      <circle cx="300" cy="150" r="60" fill="#EC4186" />
      <circle cx="280" cy="130" r="10" fill="white" />
      <circle cx="320" cy="130" r="10" fill="white" />
      <circle cx="280" cy="130" r="5" fill="#EE544A">
        <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="320" cy="130" r="5" fill="#EE544A">
        <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite" />
      </circle>

      {/* Robot body */}
      <rect x="250" y="210" width="100" height="100" fill="#EC4186" rx="10" />

      {/* Animated arms */}
      <rect x="220" y="220" width="30" height="80" fill="#EC4186" rx="5">
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 235 260; 10 235 260; 0 235 260"
          dur="3s"
          repeatCount="indefinite"
        />
      </rect>
      <rect x="350" y="220" width="30" height="80" fill="#EC4186" rx="5">
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 365 260; -10 365 260; 0 365 260"
          dur="3s"
          repeatCount="indefinite"
        />
      </rect>

      {/* Circuit pattern with animation */}
      <path d="M200,50 Q250,30 300,50 T400,50" stroke="white" stroke-width="2" fill="none" />
      <path d="M200,70 Q300,40 400,70" stroke="white" stroke-width="2" fill="none" />
      <circle cx="250" cy="80" r="3" fill="white">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="350" cy="80" r="3" fill="white">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
      </circle>

      {/* Animated AI Brain representation */}
      <circle cx="150" cy="100" r="40" fill="#EE544A" opacity="0.7" />
      <path d="M130,90 Q150,70 170,90 T210,90" stroke="white" stroke-width="2" fill="none">
        <animate attributeName="d" values="M130,90 Q150,70 170,90 T210,90;M130,85 Q150,65 170,85 T210,85;M130,90 Q150,70 170,90 T210,90" dur="4s" repeatCount="indefinite" />
      </path>
      <path d="M130,110 Q150,130 170,110 T210,110" stroke="white" stroke-width="2" fill="none">
        <animate attributeName="d" values="M130,110 Q150,130 170,110 T210,110;M130,115 Q150,135 170,115 T210,115;M130,110 Q150,130 170,110 T210,110" dur="4s" repeatCount="indefinite" />
      </path>

      {/* Animated neural network connections */}
      <line x1="150" y1="100" x2="280" y2="150" stroke="#EC4186" stroke-width="1" opacity="0.5">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
      </line>
      <line x1="300" y1="150" x2="400" y2="100" stroke="#EC4186" stroke-width="1" opacity="0.5">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
      </line>
      <line x1="400" y1="100" x2="450" y2="150" stroke="#EC4186" stroke-width="1" opacity="0.5">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
      </line>

      {/* Animated floating elements */}
      <circle cx="500" cy="80" r="15" fill="#EE544A" opacity="0.6">
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 0,-20; 0,0"
          dur="4s"
          repeatCount="indefinite"
        />
      </circle>
      <circle cx="520" cy="60" r="10" fill="#EC4186" opacity="0.6">
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; -10,0; 0,0"
          dur="5s"
          repeatCount="indefinite"
        />
      </circle>
      <circle cx="480" cy="100" r="8" fill="white" opacity="0.6">
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 5,-10; 0,0"
          dur="6s"
          repeatCount="indefinite"
        />
      </circle>

      {/* Animated code brackets */}
      <path d="M50,200 L60,190 L60,210 Z" fill="white" opacity="0.7">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
      </path>
      <path d="M540,200 L530,190 L530,210 Z" fill="white" opacity="0.7">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
      </path>
    </svg>
  );
}

export default AIRoboticsIllustration;