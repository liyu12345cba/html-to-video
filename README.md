# HTML Animation to Video Tool / HTML 动画转视频工具

<div align="center">

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0-green.svg)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)

**A Node.js tool to record local HTML animations as MP4 videos**

**将本地 HTML 动画文件录制为 MP4 视频的 Node.js 工具**

[English](#english) · [中文](#chinese)

</div>

---

<a name="english"></a>
## 🇺🇸 English

### What is this?

A simple command-line tool that turns your HTML animations into MP4 video files. It uses Puppeteer to capture frames from your HTML file and FFmpeg to stitch them into a smooth video — no screen recording software needed.

### Features

- 🎬 Record any HTML/CSS/JS animation as MP4
- 🖥️ Custom resolution (up to 4K supported)
- ⏱️ Set exact recording duration
- 🎞️ Configurable frame rate (24/30/60fps)
- 💻 Cross-platform: Windows, macOS, Linux

### Requirements

- **Node.js** 14.0+ (18+ recommended)
- **FFmpeg** installed and added to PATH

#### Install FFmpeg

**macOS:**
```bash
brew install ffmpeg
```

**Windows:**
1. Download from [FFmpeg official site](https://ffmpeg.org/download.html)
2. Extract to a folder (e.g. `C:\ffmpeg`)
3. Add the `bin` folder to your system PATH
4. Restart your terminal and run `ffmpeg -version` to verify

**Ubuntu/Debian:**
```bash
sudo apt update && sudo apt install ffmpeg
```

**CentOS/RHEL:**
```bash
sudo yum install epel-release && sudo yum install ffmpeg
```

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/html-to-video.git
cd html-to-video
npm install
```

### Usage

```bash
npm start
```

Follow the prompts to enter:
- Path to your HTML file
- Output video filename
- Resolution (e.g. `1280x720`, `1920x1080`)
- Duration (seconds)
- Frame rate (FPS)

### Parameters

| Parameter | Description | Default | Example |
|-----------|-------------|---------|---------|
| HTML file path | Path to the HTML file to record | — | `./animation.html` |
| Output filename | Name of the generated video | `output.mp4` | `my-video.mp4` |
| Resolution | Width x Height | `1280x720` | `1920x1080` |
| Duration | Recording length in seconds | `10` | `30` |
| FPS | Frames per second | `30` | `60` |

### How it works

1. Puppeteer launches a headless browser and opens your HTML file
2. Frames are captured at the specified FPS
3. FFmpeg encodes the frames into an H.264 MP4 (yuv420p for max compatibility)

### Troubleshooting

| Problem | Cause | Solution |
|---------|-------|----------|
| FFmpeg not found | Not installed or not in PATH | Install FFmpeg and restart terminal |
| Black/blank video | Resources not loading | Use absolute paths for assets in HTML |
| Choppy video | Complex animation rendering too slow | Lower FPS or resolution |
| Program crashes | Low memory | Reduce duration, resolution, or FPS |
| FFmpeg fails on Windows | Path contains spaces | Move files to a simple path like `C:\videos\` |

---

<a name="chinese"></a>
## 🇨🇳 中文

### 这是什么？

一个简单的命令行工具，可以将你的 HTML 动画录制为 MP4 视频文件。它使用 Puppeteer 无头浏览器逐帧截图，再通过 FFmpeg 合成为流畅视频——无需任何录屏软件。

### 功能特点

- 🎬 将任意 HTML/CSS/JS 动画录制为 MP4
- 🖥️ 自定义分辨率（支持最高 4K）
- ⏱️ 精确设置录制时长
- 🎞️ 可配置帧率（24/30/60fps）
- 💻 跨平台支持：Windows、macOS、Linux

### 环境要求

- **Node.js** 14.0 或更高版本（推荐 18+）
- **FFmpeg** 已安装并添加到系统 PATH

#### 安装 FFmpeg

**macOS：**
```bash
brew install ffmpeg
```

**Windows：**
1. 访问 [FFmpeg 官网](https://ffmpeg.org/download.html) 下载
2. 解压到任意目录（如 `C:\ffmpeg`）
3. 将 `bin` 目录添加到系统环境变量 PATH
4. 重启命令行，运行 `ffmpeg -version` 验证安装

**Ubuntu/Debian：**
```bash
sudo apt update && sudo apt install ffmpeg
```

**CentOS/RHEL：**
```bash
sudo yum install epel-release && sudo yum install ffmpeg
```

### 安装步骤

```bash
git clone https://github.com/你的用户名/html-to-video.git
cd html-to-video
npm install
```

### 使用方法

```bash
npm start
```

按提示依次输入：
- HTML 文件路径
- 输出视频文件名
- 录制分辨率（如 `1280x720`、`1920x1080`）
- 录制时长（秒）
- 帧率（FPS）

### 参数说明

| 参数 | 说明 | 默认值 | 示例 |
|------|------|--------|------|
| HTML 文件路径 | 要录制的 HTML 文件位置 | 无 | `./animation.html` |
| 输出文件名 | 生成的视频文件名 | `output.mp4` | `my-video.mp4` |
| 录制分辨率 | 宽x高 | `1280x720` | `1920x1080` |
| 录制时长 | 录制的秒数 | `10` | `30` |
| 帧率 FPS | 每秒帧数 | `30` | `60` |

### 工作原理

1. Puppeteer 启动无头浏览器并打开你的 HTML 文件
2. 按照指定帧率逐帧截图
3. FFmpeg 将截图序列编码为 H.264 MP4 视频（yuv420p 格式，兼容性最佳）

### 常见问题

| 问题 | 原因 | 解决方法 |
|------|------|----------|
| 提示未检测到 FFmpeg | 未安装或未加入 PATH | 安装 FFmpeg 并重启终端 |
| 视频是黑屏 | 外部资源加载失败 | HTML 中资源使用绝对路径 |
| 视频卡顿 | 动画渲染耗时超过帧间隔 | 降低帧率或分辨率 |
| 程序崩溃 | 内存不足 | 缩短时长、降低分辨率或帧率 |
| Windows 下命令失败 | 路径包含空格 | 将文件放在简单路径下如 `C:\videos\` |

---

## License / 许可证

[MIT](LICENSE) © 2024
