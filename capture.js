const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { execSync } = require('child_process');

// 创建交互式输入接口
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 封装问题输入函数
function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

// 检查 FFmpeg 是否安装
function checkFFmpeg() {
  try {
    execSync('ffmpeg -version', { stdio: 'ignore' });
    return true;
  } catch (error) {
    return false;
  }
}

// 主函数
async function main() {
  console.log('\n🎬 HTML 动画转视频工具');
  console.log('─────────────────────────────');

  // 检查 FFmpeg
  if (!checkFFmpeg()) {
    console.error('\n❌ 错误：未检测到 FFmpeg');
    console.error('请先安装 FFmpeg：');
    console.error('  macOS: brew install ffmpeg');
    console.error('  Windows: 从 https://ffmpeg.org/download.html 下载');
    console.error('  Linux: sudo apt install ffmpeg 或 sudo yum install ffmpeg\n');
    process.exit(1);
  }

  try {
    // 获取用户输入
    const htmlPath = await question('? HTML 文件路径: ');
    const outputName = (await question('? 输出文件名 (默认: output.mp4): ')) || 'output.mp4';
    const resolution = (await question('? 录制分辨率 (默认: 1280x720): ')) || '1280x720';
    const duration = parseInt((await question('? 录制时长，单位秒 (默认: 10): ')) || '10');
    const fps = parseInt((await question('? 帧率 FPS (默认: 30): ')) || '30');

    rl.close();

    // 解析分辨率
    const [width, height] = resolution.split('x').map(Number);

    // 转换为绝对路径
    const absoluteHtmlPath = path.resolve(htmlPath);

    // 检查文件是否存在
    if (!fs.existsSync(absoluteHtmlPath)) {
      console.error(`\n❌ 错误：文件不存在 ${absoluteHtmlPath}\n`);
      process.exit(1);
    }

    const totalFrames = duration * fps;
    const frameInterval = 1000 / fps;

    // 显示录制参数
    console.log('\n📋 录制参数确认：');
    console.log(`   文件：${absoluteHtmlPath}`);
    console.log(`   输出：${outputName}`);
    console.log(`   分辨率：${width} x ${height}`);
    console.log(`   时长：${duration} 秒`);
    console.log(`   帧率：${fps} fps`);
    console.log(`   总帧数：${totalFrames} 帧`);

    const startTime = Date.now();

    // 创建临时帧目录
    const framesDir = path.join(__dirname, 'frames');
    if (fs.existsSync(framesDir)) {
      fs.rmSync(framesDir, { recursive: true });
    }
    fs.mkdirSync(framesDir);

    console.log('\n🚀 开始录制...');

    // 启动 Puppeteer
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    await page.setViewport({ width, height });
    await page.goto(`file://${absoluteHtmlPath}`, { waitUntil: 'networkidle0' });

    // 截图循环
    for (let i = 0; i < totalFrames; i++) {
      const frameNumber = String(i + 1).padStart(4, '0');
      const framePath = path.join(framesDir, `frame_${frameNumber}.png`);

      await page.screenshot({ path: framePath });

      // 显示进度
      const progress = ((i + 1) / totalFrames * 100).toFixed(1);
      const barLength = 20;
      const filledLength = Math.round((i + 1) / totalFrames * barLength);
      const bar = '█'.repeat(filledLength) + '░'.repeat(barLength - filledLength);
      process.stdout.write(`\r   截图进度：[${bar}] ${i + 1}/${totalFrames} (${progress}%)`);

      // 等待下一帧
      if (i < totalFrames - 1) {
        await new Promise(resolve => setTimeout(resolve, frameInterval));
      }
    }

    console.log('\n');
    await browser.close();

    // 合成视频
    console.log('🎞  正在合成视频...');
    console.log('   FFmpeg 处理中...');

    const outputPath = path.resolve(outputName);
    const ffmpegCmd = `ffmpeg -r ${fps} -i "${framesDir}/frame_%04d.png" -c:v libx264 -pix_fmt yuv420p -y "${outputPath}"`;

    execSync(ffmpegCmd, { stdio: 'ignore' });

    // 清理临时文件
    fs.rmSync(framesDir, { recursive: true });

    const endTime = Date.now();
    const totalTime = ((endTime - startTime) / 1000).toFixed(1);

    console.log('\n✅ 完成！');
    console.log(`   视频已保存：${outputPath}`);
    console.log(`   分辨率：${width}x${height}，时长：${duration}s`);
    console.log(`   总耗时：${totalTime} 秒\n`);

  } catch (error) {
    console.error('\n❌ 发生错误：', error.message);
    process.exit(1);
  }
}

main();
