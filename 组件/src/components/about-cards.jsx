import { createRoot } from 'react-dom/client';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './ui/card.jsx';
import './about-cards.css';

// 在这里修改三张卡片的内容；ui/card.jsx 负责通用卡片结构。
function AboutCards() {
  return (
    <div className="about-grid">
      <Card className="about-card" role="article" aria-labelledby="profile-card-title">
        <CardHeader>
          <CardDescription>我的个人名片</CardDescription>
          <CardTitle><h3 id="profile-card-title">王梓亦 <span aria-hidden="true">✳</span></h3></CardTitle>
        </CardHeader>
        <CardContent>
          <p>很高兴在这里遇见你。<br />这是我的第一版个人小站，<br />也是一个可以随时更新的自我介绍。</p>
        </CardContent>
        <CardFooter>
          <div className="tags"><span>个人主页</span><span>持续更新中</span></div>
        </CardFooter>
      </Card>

      <Card className="about-card about-card-yellow" role="article" aria-labelledby="hobbies-card-title">
        <CardHeader>
          <span className="doodle" aria-hidden="true">☀</span>
          <CardTitle><h3 id="hobbies-card-title">我的热爱</h3></CardTitle>
        </CardHeader>
        <CardContent>
          <p>把喜欢的事写在这里。<br />一本书、一首歌，<br />或一件想一直做下去的小事。</p>
        </CardContent>
        <CardFooter><span className="editable-label">留给你的真实故事</span></CardFooter>
      </Card>

      <Card className="about-card about-card-lavender" role="article" aria-labelledby="explore-card-title">
        <CardHeader>
          <span className="doodle" aria-hidden="true">✎</span>
          <CardTitle><h3 id="explore-card-title">最近在探索</h3></CardTitle>
        </CardHeader>
        <CardContent>
          <p>从 HTML、CSS、JS 开始，<br />把想法变成看得见的页面。<br />下一站：认识和使用组件。</p>
        </CardContent>
        <CardFooter><span className="editable-label">每次动手，都是新进展</span></CardFooter>
      </Card>
    </div>
  );
}

export function mountAboutCards(container) {
  if (container) createRoot(container).render(<AboutCards />);
}
