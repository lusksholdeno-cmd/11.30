import './button.css';

/** 原生 JavaScript 按钮组件，可在任意容器中使用。 */
export function createButton({ label = '按钮', onClick } = {}) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ui-button';
  button.textContent = label;
  if (onClick) button.addEventListener('click', onClick);
  return button;
}
