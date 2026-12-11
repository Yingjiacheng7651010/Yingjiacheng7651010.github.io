# 嘉灼叶华

[访问个人主页](https://yingjiacheng7651010.github.io/)

个人开源项目索引，涵盖多智能体协作、检索问答、接口测试和后端服务。

## 本地运行

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，浏览器打开 `http://127.0.0.1:8000/`。无需安装前端依赖。

- 在 `index.html` 修改个人介绍、导航和技术栈。
- 在 `main.js` 维护项目数组。前三项为精选项目，项目名称转小写后对应仓库名和 SVG 图标文件名。
- 在 `style.css` 调整主题和响应式布局。图片和字体由本站提供。
- GitHub Pages 从 `main` 分支根目录发布。更新前检查公开内容，更新后核对线上首页与项目链接。如需回退，用 `git revert` 撤销对应提交再推送。

## 致谢

Design based on [xinrui-z.github.io by Xinrui Zhou](https://github.com/xinrui-z/xinrui-z.github.io). The theme variables and dither treatment are adapted under the [MIT license](LICENSE). The desk scene, cat and project icons are original artwork for this homepage.

[缝合像素字体](fonts/OFL-fusion.txt)与 [Pixelify Sans](fonts/OFL-pixel.txt) 按 SIL Open Font License 分发。
