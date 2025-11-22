import {data} from '../data/kayboards-caps.js';
import { mouseClickInput } from '../components/mouse-input.js';

export function createBaseLayout() {
  document.body.className = 'body';

  const container = document.createElement('div');
  container.classList.add('container');
  document.body.append(container);

  const header = document.createElement('header');
  header.classList.add('header');
  container.append(header);

  const title = document.createElement('h1');
  title.classList.add('header__title');
  title.textContent = 'virtual-keyboard';
  const subTitle = document.createElement('span');
  subTitle.classList.add('header__subtitle');
  subTitle.textContent = '(only input, without func)';
  title.append(subTitle);
  header.append(title);

  const main = document.createElement('main');
  main.classList.add('main-section');
  container.append(main);

  const textAreaContainer = document.createElement('div');
  textAreaContainer.classList.add('main-section__text-area-container');
  main.append(textAreaContainer);

  const textArea = document.createElement('textarea');
  textArea.classList.add('main-section__text-area');
  textArea.id = 'textArea';
  textArea.rows = 5;
  textArea.cols = 91;
  textArea.autofocus = true;
  textAreaContainer.append(textArea)

  const keyboardContainer = document.createElement('div');
  keyboardContainer.classList.add('main-section__keyboard-container', 'keyboard');
  main.append(keyboardContainer);

  const textContainer = document.createElement('div');
  textContainer.classList.add('main-section__text-container');
  main.append(textContainer);

  const firstText = document.createElement('p');
  firstText.classList.add('main-section__text');
  firstText.textContent = 'Keyboard created by Windows OS';
  textContainer.append(firstText);

  const secondText = document.createElement('p');
  secondText.classList.add('main-section__text');
  secondText.textContent = 'For lang change use ctrl + shift';
  textContainer.append(secondText);

  const languageText = document.createElement('p');
  languageText.classList.add('main-section__text');

  const firstSpan = document.createElement('span');
  firstSpan.textContent = 'Current lang: ';

  const secondSpan = document.createElement('span');
  secondSpan.classList.add('main-section__lang');
  secondSpan.textContent = ' ';
  languageText.append(firstSpan, secondSpan);

  textContainer.append(languageText);

  return document.body;
}

export function showCurrentLang(state) {
  document.querySelector('.main-section__lang').textContent = `${state.lang}`;
}

export function createCapsLayout() {
  const { keyCodeArr, dataColorAtr, dataAddClassAtr } = data;

  keyCodeArr.forEach((row, rowIndex) => {
    let capsRow = document.createElement('div');
    capsRow.classList.add('keyboard__row');

    row.forEach((_, capsIndex) => {
      const btn = document.createElement('div');
      btn.classList.add('keyboard__button');
      btn.dataset.key = keyCodeArr[rowIndex][capsIndex];
      dataColorAtr[rowIndex][capsIndex] !== '' ? btn.dataset.color = dataColorAtr[rowIndex][capsIndex] : '';
      dataAddClassAtr[rowIndex][capsIndex] !== '' ? btn.dataset.atr = dataAddClassAtr[rowIndex][capsIndex] : '';
      btn.addEventListener('click', mouseClickInput);
      capsRow.append(btn);
    });

    document.querySelector('.keyboard').append(capsRow);
  });

  document.querySelectorAll('[data-color="blue"]').forEach(el => el.classList.add('keyboard__button_blue'));
  document.querySelectorAll('[data-color="red"]').forEach(el => el.classList.add('keyboard__button_red'));
  document.querySelectorAll('[data-atr="long"]').forEach(el => el.classList.add('keyboard__button_long'));
  document.querySelectorAll('[data-atr="space"]').forEach(el => el.classList.add('keyboard__button_space'));
  document.querySelectorAll('[data-atr="shiftR"]').forEach(el => el.classList.add('keyboard__button_shiftR'));
  document.querySelectorAll('[data-atr="tab"]').forEach(el => el.classList.add('keyboard__button_tab'));
};

export const setLocalStorage = (state) => {
  localStorage.setItem('language', state.lang);
};