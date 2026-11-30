import './shadcn.css';
import { mountAboutCards } from './components/about-cards.jsx';
import { mountWelcomeCard } from './components/welcome-card.js';

mountAboutCards(document.querySelector('#about-cards'));

// 新组件在这里导入，再挂载到页面的 #component-slot 中。
mountWelcomeCard(document.querySelector('#component-slot'));

const themeButton = document.querySelector('#theme-toggle');
themeButton.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', dark ? '切换浅色模式' : '切换深色模式');
  themeButton.textContent = dark ? '☀' : '☾';
});

const guideButton = document.querySelector('#guide-toggle');
const guide = document.querySelector('#install-guide');
guideButton.addEventListener('click', () => {
  guide.hidden = !guide.hidden;
  guideButton.setAttribute('aria-expanded', String(!guide.hidden));
  guideButton.textContent = guide.hidden ? '查看安装小抄' : '收起安装小抄';
});
