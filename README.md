<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg" />
  <img src="./assets/hero-light.svg" width="100%" alt="oneincase · 与鱼共码" />
</picture>

我是 **oneincase**，独立开发者。用 Rust 做跨平台桌面应用，用 WebGL 把动态壁纸带进浏览器。喜欢复古游戏，也爱吃鱼。🐟

I build desktop apps in Rust and bring animated wallpapers to the browser with WebGL. I also have a soft spot for retro games and fish.

## 代表作品 · Selected projects

<table>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/oneincase/RetroBox"><img src="https://raw.githubusercontent.com/oneincase/RetroBox/main/docs/screenshots/home.png" width="100%" alt="RetroBox 游戏库首页" /></a>
<h3><a href="https://github.com/oneincase/RetroBox">RetroBox</a></h3>
<code>Rust</code> <code>Slint</code> <code>Libretro</code>
<p>一座跨平台的复古游戏库。内置 26 个模拟器核心，覆盖 28 个游戏平台。换台电脑，也能同步存档接着玩。</p>
<p>Play games from 28 systems on macOS, Windows and Linux. Pick up where you left off with encrypted save sync.</p>
<a href="https://oneincase.github.io/RetroBox/#preview">界面预览 · Preview</a> · <a href="https://oneincase.github.io/RetroBox/#download">下载 · Download</a>
</td>
<td width="50%" valign="top">
<a href="https://github.com/oneincase/webwallgl"><img src="https://raw.githubusercontent.com/oneincase/webwallgl/main/.github/assets/editor-zh.jpg" width="100%" alt="WebWallGL 可视化场景编辑器" /></a>
<h3><a href="https://github.com/oneincase/webwallgl">WebWallGL</a></h3>
<code>WebGL2</code> <code>npm</code> <code>MIT</code>
<p>在浏览器里播放场景、网页和视频壁纸。从一张原画开始，在编辑器里拆分图层、添加动画，再导出为 Wallpaper Engine 场景。</p>
<p>Play wallpapers in the browser or turn artwork into an animated Wallpaper Engine scene with the visual editor.</p>
<a href="https://github.com/oneincase/webwallgl#嵌入网页">网页接入 · Embed</a> · <a href="https://github.com/oneincase/webwallgl/releases">桌面版 · Desktop</a>
</td>
</tr>
</table>

### [WallpaperEM](https://github.com/oneincase/WallpaperEM) · 桌面壁纸引擎

用 Rust 和 Tauri 构建，支持场景、网页、视频和图片壁纸。把壁纸分享给朋友，对方用手机扫码就能看实时效果。

A cross-platform wallpaper engine built with Rust and Tauri. Share a live preview with a QR code that opens on a phone.

## 开源协作 · Open source

我是 [**dsh-wallpaper-engine**](https://github.com/elysia395/dsh-wallpaper-engine) 的核心贡献者。我写的 **WebWallGL** 负责在 DSH 网页里渲染壁纸，**media-bridge** 提供系统音频频谱和正在播放的歌曲信息。

As a core contributor to dsh-wallpaper-engine, I built its wallpaper renderer and the media bridge that connects it to system audio and playback metadata.

| 项目 · Project | 用途 · What it does |
| --- | --- |
| [media-bridge](https://github.com/oneincase/media-bridge) | 获取曲目信息、分析音频频谱、控制播放。<br>Read track metadata, analyze audio and control playback across desktop platforms. |
| [WallpaperEM-Plasma](https://github.com/oneincase/WallpaperEM-Plasma) | 在 KDE Plasma 上同时显示动态壁纸和桌面图标。<br>Run animated wallpapers behind desktop icons on KDE Plasma. |
| [utools-polymerization-ocr](https://github.com/oneincase/utools-polymerization-ocr) | 在 uTools 中使用多种文字识别服务。<br>Access multiple OCR services from uTools. |

## 贡献记录 · Contributions

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/oneincase/oneincase/output/github-snake-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/oneincase/oneincase/output/github-snake-light.svg" />
  <img alt="snake animation" src="https://raw.githubusercontent.com/oneincase/oneincase/output/github-snake.svg" />
</picture>
