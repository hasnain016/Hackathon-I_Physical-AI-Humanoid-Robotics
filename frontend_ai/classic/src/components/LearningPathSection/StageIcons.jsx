import React from 'react';

export function BeginnerStageIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" fill="none"/>
      <circle cx="32" cy="32" r="28" fill="#EC4186" />
      <path d="M24 28 L36 28 M24 34 L40 34 M24 40 L32 40" stroke="white" stroke-width="3" fill="none" />
    </svg>
  );
}

export function IntermediateStageIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" fill="none"/>
      <circle cx="32" cy="32" r="28" fill="#38124A" />
      <path d="M24 26 L40 26 M24 32 L40 32 M24 38 L36 38" stroke="white" stroke-width="3" fill="none" />
      <path d="M30 20 L34 20 L34 26 L30 26 Z" fill="white" />
    </svg>
  );
}

export function AdvancedStageIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" fill="none"/>
      <circle cx="32" cy="32" r="28" fill="#EE544A" />
      <path d="M24 24 L40 24 M24 32 L40 32 M24 40 L36 40" stroke="white" stroke-width="3" fill="none" />
      <path d="M28 18 L36 18 L36 24 L28 24 Z" fill="white" />
      <path d="M32 14 L32 18" stroke="white" stroke-width="3" />
    </svg>
  );
}