<div align="center">

# GPT 6.3 Astra · 要有光

**非官方概念短片。18.58 秒，从深水抵达群星，再回到水面。**

[English](README.md) · [原画提示词](docs/art-direction.txt) · [素材授权](ASSET-LICENSES.md)

<img src="docs/stills/six-wings.jpg" alt="刻有眼纹的金轮悬在六片羽翼之间" width="100%">

</div>

一颗星落进深水。它穿过分海、云阶、瞳孔和血月下的高塔，经由指尖化作漫天书页。镜头穿过六翼之间层叠的金轮，八芒星最终回到原来的水面。

这是 AI 制作的圣经史诗风概念片，**不是 OpenAI 的官方发布**。从创意构思、视觉素材到程序化动画、三维渲染、音乐节奏分析和视频合成，都是这次 AI 创作的一部分。仓库提供可以研究、运行的工程，不含原配乐和带原配乐的成片。

| 分海 | 天梯 |
| --- | --- |
| ![红袍的人站在两面水墙之间](docs/stills/parted-sea.jpg) | ![云海中的阶梯通往光源](docs/stills/stairway.jpg) |
| **巴别塔** | **羊皮书页** |
| ![血月前的巴别塔](docs/stills/babel.jpg) | ![散落飞旋的羊皮纸书页](docs/stills/manuscript.jpg) |

## 技术与意象

- Python 负责 11 段镜头的切换。六张 ImageGen 原画作为浮雕网格的纹理；海面、天梯、书页、金轮和粒子由 GLSL 程序化生成。Pillow 制作字幕遮罩与书页纹理。
- 指定本地音乐时，FFmpeg 解码，NumPy 分析短时频谱能量和频谱通量，控制光与粒子的响应。镜头切点固定；静音时两个音频输入值为零。
- ModernGL 用浮点缓冲渲染，支持每帧多次时间采样；后处理叠加泛光、色彩、颗粒和轻微色差，RGB 帧送入 FFmpeg 编码为 BT.709 H.264。
- 原初深水和第一道光借自《创世记》，分海来自《出埃及记》，云中阶梯借自雅各之梦。六翼取自《以赛亚书》的撒拉弗，轮中套轮取自《以西结书》。把它们放到同一镜头、用八芒星贯穿，是影片自己的视觉设计。

## 项目结构

```text
astra.py             入口、镜头时间表、音频分析、渲染导出
acts.py              镜头内绘制顺序
manuscript.py        书页与星表纹理
shaders/             GLSL 着色器
assets/art/          六张 AI 原画
assets/fonts/        字体和原许可证
docs/art-direction.txt  原工程保留的绘图提示词
docs/stills/         本版实际渲染的画面
requirements.txt     Python 依赖
```

## 运行与 4K 导出

需要 Python 3.12、OpenGL 4.3+、以及 PATH 中带 `libx264` 的 FFmpeg。Linux 无桌面时加 `--backend egl`；Windows 用默认后端。NVIDIA 环境可选 `--encoder h264_nvenc`，需显卡、驱动和 FFmpeg 均支持。macOS 原生 OpenGL 不满足 4.3 要求。

```sh
python -m venv .venv
# Linux: source .venv/bin/activate
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python astra.py --width 1280 --samples 4 --frames 1.4 4.1 5.6 8.8 10.7 11.88 --out out/still
python astra.py --width 3840 --fps 50 --samples 12 --quality 17 --out out/astra-4k-silent
```

默认输出不含音轨。想试渲染金轮一小段，加 `--start 11.28 --end 12.28`。添加自有或获授权的音乐用 `--audio path/to/your-track.wav`。默认片名上方是英文；指定本地字体 `--chinese-font path/to/NotoSerifSC.ttf` 可恢复“要有光”，若字体为 TTC，可用 `--chinese-index` 指定字形集合的索引。

## 提示词、致谢与授权

[提示词原文](docs/art-direction.txt) 保存了分海、云海、六翼、巴别塔和手部原画的描述；工程压缩包有虹膜图，但没有它的原提示词。原创代码采用 [MIT](LICENSE)；Cinzel 与 Cormorant Garamond 附其原始 SIL OFL 1.1 许可证。原版配乐来自 Claude Fable 5.2 与 Mythos 5.2 发布片，未随本仓库再分发。原画、字体和配乐的范围详见[素材授权](ASSET-LICENSES.md)。

[实测结果与测试范围](docs/verification.md)。
