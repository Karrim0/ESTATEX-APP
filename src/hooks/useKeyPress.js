
// ============================================
// hooks/useKeyPress.js
// ============================================

import { useState, useEffect } from 'react';

/**
 * useKeyPress Hook
 * Detects when a specific key is pressed
 * 
 * @param {string} targetKey - The key to listen for (e.g., 'Enter', 'Escape')
 * @returns {boolean} - Whether the key is currently pressed
 */

export const useKeyPress = (targetKey) => {
  const [keyPressed, setKeyPressed] = useState(false);

  useEffect(() => {
    const downHandler = ({ key }) => {
      if (key === targetKey) {
        setKeyPressed(true);
      }
    };

    const upHandler = ({ key }) => {
      if (key === targetKey) {
        setKeyPressed(false);
      }
    };

    window.addEventListener('keydown', downHandler);
    window.addEventListener('keyup', upHandler);

    return () => {
      window.removeEventListener('keydown', downHandler);
      window.removeEventListener('keyup', upHandler);
    };
  }, [targetKey]);

  return keyPressed;
};

// Usage Example:
// const enterPressed = useKeyPress('Enter');
// const escapePressed = useKeyPress('Escape');
// 
// useEffect(() => {
//   if (enterPressed) {
//     handleSubmit();
//   }
//   if (escapePressed) {
//     closeModal();
//   }
// }, [enterPressed, escapePressed]);
export default useKeyPress;