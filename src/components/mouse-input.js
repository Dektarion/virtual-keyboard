import { state, changeCapsMap } from '../data/kayboards-caps.js';
import { renderCapsSymbol } from './caps-symbol.js';

function calculateString(startCursorPosition, endCursorPosition, text, content, key) {
  if (key === 'Backspace') {
    if (startCursorPosition === endCursorPosition) {
      return text.slice(0, startCursorPosition - 1) + text.slice(endCursorPosition);
    } else {
      return text.slice(0, startCursorPosition) + text.slice(endCursorPosition);
    };
  } else if (key === 'Delete') {
    if (startCursorPosition === endCursorPosition) {
      return text.slice(0, startCursorPosition) + text.slice(endCursorPosition + 1);
    } else {
      return text.slice(0, startCursorPosition) + text.slice(endCursorPosition);
    };
  } else {
    return text.slice(0, startCursorPosition) + content + text.slice(endCursorPosition);
  };
}

function changeCursorPosition(startCursorPosition, endCursorPosition, textArea, key) {
  if (key === 'ArrowUp') {
    startCursorPosition = 0;
  } else if (key === 'ArrowLeft' || key === 'Backspace') {
      if (startCursorPosition === endCursorPosition) {
        startCursorPosition--;
      }
  } else if (key === 'ArrowDown') {
    startCursorPosition = textArea.value.length;
  } else if (key === 'Delete') {
      startCursorPosition = startCursorPosition;
  } else {
    startCursorPosition++;
  }

  if (key === 'ArrowRight' && startCursorPosition === endCursorPosition) {
    startCursorPosition = endCursorPosition;
  } else {
    endCursorPosition = startCursorPosition
  };



  textArea.selectionStart = startCursorPosition;
  textArea.selectionEnd  = endCursorPosition;
}

export function mouseClickInput(event) {
  const textArea = document.getElementById('textArea');
  textArea.focus();

  let startCursorPosition = textArea.selectionStart;
  let endCursorPosition = textArea.selectionEnd;

  if (event.target.textContent === 'Alt' || event.target.textContent === 'Win' || event.target.textContent === 'Tab'
    || event.target.textContent === 'Shift' || event.target.textContent === 'Ctrl') {
    return;
  };

  if (event.target.dataset.key === 'Enter') {
    textArea.value = calculateString(startCursorPosition, endCursorPosition, textArea.value, '\n');
    changeCursorPosition(startCursorPosition, endCursorPosition, textArea);
  } else if (event.target.dataset.key === 'ArrowUp' || event.target.dataset.key === 'ArrowLeft'
    || event.target.dataset.key === 'ArrowDown' || event.target.dataset.key === 'ArrowRight') {
    changeCursorPosition(startCursorPosition, endCursorPosition, textArea, event.target.dataset.key);
  } else if (event.target.dataset.key === 'Backspace' || event.target.dataset.key === 'Delete') {
    textArea.value = calculateString(startCursorPosition, endCursorPosition, textArea.value, '', event.target.dataset.key);
    changeCursorPosition(startCursorPosition, endCursorPosition, textArea, event.target.dataset.key);
  } else if (event.target.dataset.key === 'CapsLock') {
    state.caps = changeCapsMap[state.caps];
    renderCapsSymbol(state);
    document.querySelector(`[data-key="CapsLock"]`).classList.toggle('active');
  } else {
    textArea.value = calculateString(startCursorPosition, endCursorPosition, textArea.value, event.target.textContent);
    changeCursorPosition(startCursorPosition, endCursorPosition, textArea, event.target.dataset.key);
  };
}






