import { changeLangMap, changeShiftMap, changeCapsMap, state } from './data/kayboards-caps.js';
import { createBaseLayout, showCurrentLang, createCapsLayout, setLocalStorage } from './components/main-elements.js';
import { renderCapsSymbol } from './components/caps-symbol.js';

// Создание элементов
createBaseLayout();
createCapsLayout();
setLocalStorage(state);
showCurrentLang(state);
renderCapsSymbol(state);

// Клавиатура физическая
document.addEventListener('keydown', (event) => {
  document.getElementById('textArea').focus();

  if (event.code === 'Tab' || event.getModifierState('Alt')) {
    event.preventDefault();
  }

  if (event.code === 'CapsLock') {
    state.caps = changeCapsMap[state.caps];
  };

  if (event.key === 'Shift') {
    state.shiftBtn = true;
  };

  if (event.getModifierState('Shift') && event.getModifierState('Control')) {
    state.lang = changeLangMap[state.lang];
    state.shiftBtn = changeShiftMap[state.shiftBtn];
    showCurrentLang(state);
    setLocalStorage(state);
  };

  renderCapsSymbol(state);

  if (event.code !== 'CapsLock') {
    document.querySelector(`[data-key=${event.code}]`).classList.add('active');
  } else {
    document.querySelector(`[data-key="CapsLock"]`).classList.toggle('active');
  };

  if (event.getModifierState('Meta')) {
    setTimeout(() => {document.querySelector(`[data-key=${event.code}]`).classList.remove('active');}, 100);
  };
});


document.addEventListener ('keyup', (event) => {
  if (event.code !== 'CapsLock') {
    document.querySelector(`[data-key=${event.code}]`).classList.remove('active');
      if (event.key === 'Shift') {
        state.shiftBtn = false
      };
  };

  renderCapsSymbol(state);
});