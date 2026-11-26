import React, { useState, useEffect } from 'react';
import styles from './TypewriterText.module.css';

/**
 * TypewriterText Component
 * Types out words, pauses, backspaces/deletes, and loops to the next word with a blinking cursor.
 * Ensures zero layout shifts and responsive inline rendering across mobile and desktop.
 * 
 * @param {Object} props
 * @param {string[]} props.words - List of phrases to cycle through
 * @param {number} props.typingSpeed - Milliseconds per character when typing (default: 75)
 * @param {number} props.deletingSpeed - Milliseconds per character when backspacing (default: 40)
 * @param {number} props.pauseDuration - Milliseconds to hold the complete word (default: 2000)
 * @param {number} props.startDelay - Milliseconds to wait before starting backspace (default: 400)
 * @param {string} props.className - Extra CSS classes for the text container
 * @param {string} props.cursorClassName - Extra CSS classes for the cursor
 * @param {string} props.wrapperClassName - Extra CSS classes for the root wrapper
 */
export default function TypewriterText({
  words = ['the Real Economy.', '15 Crore Workers.', '1 Lakh+ Kiranas.', "Bharat's Future."],
  typingSpeed = 75,
  deletingSpeed = 40,
  pauseDuration = 2000,
  startDelay = 400,
  className = '',
  cursorClassName = '',
  wrapperClassName = ''
}) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;

    const fullWord = words[currentWordIndex];
    let timeout;

    if (!isDeleting) {
      // Typing phase
      if (currentText.length < fullWord.length) {
        timeout = setTimeout(() => {
          setCurrentText(fullWord.slice(0, currentText.length + 1));
        }, typingSpeed);
      } else {
        // Word complete -> pause before deleting
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    } else {
      // Deleting / backspacing phase
      if (currentText.length > 0) {
        timeout = setTimeout(() => {
          setCurrentText(fullWord.slice(0, currentText.length - 1));
        }, deletingSpeed);
      } else {
        // Word deleted -> switch to next word
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        timeout = setTimeout(() => {}, startDelay);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseDuration, startDelay]);

  const currentFullWord = words[currentWordIndex] || '';

  return (
    <span 
      className={`${styles.typewriterWrapper} ${wrapperClassName}`}
      aria-label={currentFullWord}
    >
      <span className={`${styles.typewriterText} ${className}`}>
        {currentText}
      </span>
      <span 
        className={`${styles.blinkingCursor} ${cursorClassName}`} 
        aria-hidden="true"
      >
        |
      </span>
    </span>
  );
}
