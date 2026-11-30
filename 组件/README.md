# 王梓亦的个人小宇宙

原生 HTML + CSS + JavaScript 个人介绍页，使用 Vite 提供开发服务器和打包功能。卡通人物为虚构示意头像；个人兴趣和经历留待本人填写。

## 启动页面

在 Cursor 的 PowerShell 终端输入：

```powershell
cd D:\cursor\11.30\组件
npm.cmd run dev
```

点击终端打印的 Local 地址。看到网页就启动成功；编辑文件并保存后会自动更新。按 Ctrl+C 停止服务。不要直接双击 HTML，本项目使用 JavaScript 模块，需要通过开发服务器访问。

如果换了电脑，或尚未安装依赖，先执行 `npm.cmd install`。这里使用 `npm.cmd` 是为兼容 PowerShell 的脚本执行策略。

## 文件位置

```text
组件/
├── index.html                 页面结构、姓名、个人介绍和卡通 SVG
├── src/
│   ├── style.css              颜色、排版、手机适配
│   ├── main.js                页面交互与组件接入入口
│   └── components/            你自己编写或复制的组件
│       ├── welcome-card.js    已接入的演示组件
│       └── ui/                基础 UI 组件目录（button.js、button.css）
├── package.json               npm 命令及依赖清单
├── package-lock.json          锁定安装版本
└── node_modules/              npm 自动安装的第三方依赖
```

## 以后怎样从组件网站安装

1. 找到组件官网的 Installation / 安装说明，先确认支持 Vanilla JavaScript（原生 JS）。React、Vue 专用组件不能直接粘贴到这个项目。
2. 在本项目目录执行官网给出的安装命令。例如官网写 `npm install 包名`，你在 PowerShell 中输入 `npm.cmd install 包名`。把“包名”替换成真实名称，不要直接运行这段占位命令。
3. 按官网说明，在 `src/components/` 新建一个接入文件，导入依赖；如果组件需要 CSS，也按文档导入对应样式。
4. 在 `src/main.js` 导入该文件，将组件渲染到 `#component-slot`。页面中的实验室就是预留展示位置。
5. 运行 `npm.cmd run dev`，打开 Local 地址检查。组件正常显示且终端无报错后，再执行 `npm.cmd run build` 验证生产打包。

已有示例的接入方式：

```javascript
import { mountWelcomeCard } from './components/welcome-card.js';
mountWelcomeCard(document.querySelector('#component-slot'));
```

第三方 npm 包放在 `node_modules/`，自己的组件代码放在 `src/components/`。二者都在你指定的“组件”项目文件夹内。

## 打包

```powershell
npm.cmd run build
npm.cmd run preview
```

`build` 生成 `dist/`，`preview` 用于本地检查打包后的网页。当前项目仅在本地创建，没有发布到互联网。


## shadcn 已配置（2026-11-30）

项目已增加 React、Tailwind 和 shadcn 配置。原来的 HTML 主页继续使用，新增 React 组件可以挂载到组件展示区。之前关于“尚未配置 React”的说明已被本节取代。

在项目根目录执行：

```powershell
cd D:\cursor\11.30\组件
pnpm dlx shadcn@latest add card
```

`components.json` 的 `aliases.ui` 指向 `src/components/ui`，`tsx: false` 表示输出 JavaScript JSX。已通过 dry-run 验证 Card 将生成在 `src/components/ui/card.jsx`。实际安装命令留给你练习，当前尚未生成 Card 文件。安装源码后还需要导入并渲染才会出现在网页上。
