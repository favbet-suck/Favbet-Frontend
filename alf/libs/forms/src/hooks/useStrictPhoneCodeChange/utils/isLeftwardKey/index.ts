import React from 'react';

const leftMovingKeys = new Set(['ArrowLeft', 'Backspace', 'Home', 'Delete']);

export const isLeftwardKey = (e: React.KeyboardEvent<HTMLInputElement>) =>
  leftMovingKeys.has(e.key) ||
  (e.ctrlKey && e.key === 'ArrowLeft') ||
  (e.metaKey && e.key === 'ArrowLeft') ||
  (e.altKey && e.key === 'ArrowLeft') ||
  (e.ctrlKey && e.key === 'Backspace');
