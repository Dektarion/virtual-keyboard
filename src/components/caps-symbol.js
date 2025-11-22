import {data} from '../data/kayboards-caps.js';

export function renderCapsSymbol(state) {
  const { lang, shiftBtn, caps } = state;
  let resOfState = '';

  if (lang === 'en' && shiftBtn === true && caps === true) {resOfState = 'enShiftCaps';}
    else if (lang === 'en' && shiftBtn === true && caps === false) {resOfState = 'enShift';}
    else if (lang === 'en' && shiftBtn === false && caps === true) {resOfState = 'enCaps';}
    else if (lang === 'en' && shiftBtn === false && caps === false) {resOfState = 'en';}
    else if (lang === 'ru' && shiftBtn === true && caps === true) {resOfState = 'ruShiftCaps';}
    else if (lang === 'ru' && shiftBtn === true && caps === false) {resOfState = 'ruShift';}
    else if (lang === 'ru' && shiftBtn === false && caps === true) {resOfState = 'ruCaps';}
    else if (lang === 'ru' && shiftBtn === false && caps === false) {resOfState = 'ru';};

  document.querySelectorAll('.keyboard__button').forEach((btn, index) => {
    btn.textContent = data[resOfState].flat()[index];
  });
};

