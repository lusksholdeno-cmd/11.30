# UI 组件源码目录

这里存放 button、dialog、card 等可复用的 UI 组件。目前 button.js 和 button.css 是本项目自写的示例，已用于页面的好心情按钮，并非从第三方网站下载。

使用示例（从 src/main.js 导入）：

```javascript
import { createButton } from './components/ui/button.js';
document.querySelector('#component-slot').append(
  createButton({ label: '点我', onClick: () => console.log('点击成功') })
);
```

以后使用网站的命令行工具下载组件时：

- 若工具支持输出目录，把目标设为 `src/components/ui`，具体参数以该网站文档为准。
- 若网站提供可复制的原生 HTML/CSS/JS 源码，把源码文件保存在此目录，并在页面中导入。
- `npm install` 安装的是依赖，默认写到 `node_modules`，不会自动在这里创建 button。
- React/Vue 专用的源码组件需要对应框架，不能直接用在当前原生 JS 页面中。确定网站后再配置其 CLI，不能仅凭目录名启用自动下载。

目录采用常见的小写 `ui` 命名，导入路径也统一使用小写。

## shadcn 已配置（2026-11-30）

项目已增加 React、Tailwind 和 shadcn 配置。原来的 HTML 主页继续使用，新增 React 组件可以挂载到组件展示区。之前关于“尚未配置 React”的说明已被本节取代。

在项目根目录执行：

```powershell
cd D:\cursor\11.30\组件
pnpm dlx shadcn@latest add card
```

`components.json` 的 `aliases.ui` 指向 `src/components/ui`，`tsx: false` 表示输出 JavaScript JSX。已通过 dry-run 验证 Card 将生成在 `src/components/ui/card.jsx`。实际安装命令留给你练习，当前尚未生成 Card 文件。安装源码后还需要导入并渲染才会出现在网页上。
