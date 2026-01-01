import React from 'react';

const SimpleRobotIllustration = () => {
  return (
    <svg
      width="240"
      height="240"
      viewBox="0 0 240 240"
      xmlns="http://www.w3.org/2000/svg"
      className="simple-robot"
    >
      {/* Robot Head with minimal glass-morphism */}
      <rect x="80" y="80" width="40" height="40" rx="8" fill="rgba(255, 255, 255, 0.9)" stroke="#8a5ac5" strokeWidth="1"/>

      {/* Simple Robot Eyes */}
      <circle cx="92" cy="95" r="4" fill="#8a5ac5"/>
      <circle cx="108" cy="95" r="4" fill="#8a5ac5"/>

      {/* Simple Robot Mouth */}
      <rect x="90" y="108" width="20" height="3" rx="1.5" fill="#8a5ac5"/>

      {/* Robot Body */}
      <rect x="60" y="125" width="80" height="75" rx="10" fill="rgba(255, 255, 255, 0.9)" stroke="#8a5ac5" strokeWidth="1"/>

      {/* Antenna */}
      <line x1="100" y1="80" x2="100" y2="65" stroke="#8a5ac5" strokeWidth="2"/>
      <circle cx="100" cy="60" r="4" fill="#8a5ac5"/>

      {/* Arms */}
      <rect x="40" y="140" width="15" height="40" rx="3" fill="rgba(255, 255, 255, 0.9)" stroke="#8a5ac5" strokeWidth="0.5"/>
      <rect x="145" y="140" width="15" height="40" rx="3" fill="rgba(255, 255, 255, 0.9)" stroke="#8a5ac5" strokeWidth="0.5"/>

      {/* Legs */}
      <rect x="75" y="205" width="12" height="30" rx="3" fill="rgba(255, 255, 255, 0.9)" stroke="#8a5ac5" strokeWidth="0.5"/>
      <rect x="113" y="205" width="12" height="30" rx="3" fill="rgba(255, 255, 255, 0.9)" stroke="#8a5ac5" strokeWidth="0.5"/>

      {/* Decorative element */}
      <circle cx="100" cy="160" r="6" fill="none" stroke="#8a5ac5" strokeWidth="1"/>

      {/* Speech Bubble */}
      <path
        d="M140 90 Q150 70 170 65 Q190 60 200 70 Q210 80 205 95 Q200 110 180 115 Q160 120 145 110 Q135 105 140 90 Z"
        fill="white"
        stroke="#8a5ac5"
        strokeWidth="2"
      />
      <text
        x="175"
        y="85"
        textAnchor="middle"
        fontSize="7"
        fill="#333"
        fontWeight="600"
        fontFamily="Arial, sans-serif"
      >
        Click on the
      </text>
      <text
        x="175"
        y="97"
        textAnchor="middle"
        fontSize="8"
        fill="#8a5ac5"
        fontWeight="700"
        fontFamily="Arial, sans-serif"
      >
        Get Started
      </text>
      <text
        x="175"
        y="109"
        textAnchor="middle"
        fontSize="7"
        fill="#333"
        fontWeight="600"
        fontFamily="Arial, sans-serif"
      >
        button!
      </text>
    </svg>
  );
};

export default SimpleRobotIllustration;