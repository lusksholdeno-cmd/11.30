import { createButton } from './ui/button.js';

// 这是一个原生 JS 示例组件：接收容器，渲染内容并绑定自己的事件。
export function mountWelcomeCard(container) {
  if (!container) return;
  container.innerHTML = `
    <div class="demo">
      <span class="demo-symbol" aria-hidden="true">✳</span>
      <h4>第一个小组件，已就位。</h4>
      <p>点一下，给今天加一点好心情。</p>
    </div>`;
  let count = 0;
  const button = createButton({ label: '收集一份好心情 ♡ ', onClick: () => {
    counter.textContent = String(++count);
  }});
  const counter = document.createElement('span');
  counter.setAttribute('aria-live', 'polite');
  counter.textContent = '0';
  button.append(counter);
  container.querySelector('.demo').append(button);
}
