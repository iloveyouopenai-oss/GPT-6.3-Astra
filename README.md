<div align="center">

# GPT 6.3 Astra · Let There Be Light

**An unofficial concept film. 18.58 seconds from the deep to the stars and back.**

[简体中文](README.zh-CN.md) · [Render the film](#render) · [Image prompts](docs/art-direction.txt) · [Asset rights](ASSET-LICENSES.md)

<img src="docs/stills/six-wings.jpg" alt="An engraved golden wheel hangs in darkness between six luminous wings" width="100%">

</div>

A star strikes black water. Its light travels through the parted sea, a staircase in the clouds, an iris, a tower under a red moon and a manuscript that comes apart in midair. After crossing a set of nested golden wheels, it returns to the water as an eight-pointed star.

This is an AI-created biblical cinematic concept trailer, **not an official OpenAI announcement**. AI handled concept development, visual generation, the procedural animation and 3D rendering code, soundtrack rhythm analysis and the final video assembly. The repository lets you inspect how the images, geometry and timing work together. The original soundtrack and scored cut aren't distributed.

## Selected frames

| The parted sea | The stairway |
| --- | --- |
| ![A red-cloaked figure between high walls of water](docs/stills/parted-sea.jpg) | ![A staircase cuts through clouds toward a light](docs/stills/stairway.jpg) |
| **Babel** | **The manuscript** |
| ![Tower of Babel against a blood-red disc](docs/stills/babel.jpg) | ![Loose manuscript leaves moving around a shaft of light](docs/stills/manuscript.jpg) |

## How the image is made

1. **Shot timing.** Python maps time to eleven shots; each GLSL pass receives the local shot time, absolute time and optional audio envelopes.
2. **Generated plates and procedural geometry.** Six ImageGen plates become textures on projected relief meshes. GLSL builds the sea, the staircase, manuscript leaves, engraved wheels and instanced motes; no 3D scene file is required. Pillow builds the title masks and the illuminated-book texture.
3. **Sound response.** With `--audio`, FFmpeg decodes a local track and NumPy measures short-time spectral energy and rising spectral flux. The shaders use these values to vary light and particles. The cut points remain authored, not automatically moved. A silent render sets both inputs to zero.
4. **Finishing.** ModernGL renders to floating-point buffers, optionally accumulating multiple time samples per frame. A glow pass and a finishing shader add bloom, color, grain and subtle chromatic separation. Raw RGB frames stream to FFmpeg for a BT.709 H.264 export.

## Visual language

The water and first light draw on Genesis; the sea corridor on Exodus; the stairway on Jacob’s dream; and the tower on Babel. The climax combines Isaiah’s six-winged seraphim with Ezekiel’s wheels within wheels. That combination, the eight-pointed star and the handwritten fragments are artistic choices rather than a literal retelling. Near-black blues and red set off thin gold highlights, so the eye follows the same speck of light from scene to scene.

## Project map

```text
astra.py             CLI, shot timing, audio analysis and render/export loop
acts.py              Draw order and procedural mesh dispatch
manuscript.py        Book and star-table texture generation
shaders/             GLSL vertex, fragment and shared shader code
assets/art/          Six generated source plates
assets/fonts/        Two unmodified fonts and their original notices
docs/art-direction.txt  Prompt text preserved from the source archive
docs/stills/         Frames rendered from this release
requirements.txt     Pinned Python dependencies
```

## Render

Use **Python 3.12**, **OpenGL 4.3+** and **FFmpeg** on PATH with `libx264`. On headless Linux add `--backend egl` (Mesa/EGL, including software rendering, works). Windows uses the default context; capable NVIDIA systems may opt into `--encoder h264_nvenc` if FFmpeg and the driver support it. macOS's native OpenGL stack does not provide the required 4.3 context.

```sh
python -m venv .venv
# Linux: source .venv/bin/activate
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python astra.py --width 1280 --samples 4 --frames 1.4 4.1 5.6 8.8 10.7 11.88 --out out/still
```

### 4K / 50 fps, no soundtrack

```sh
python astra.py --width 3840 --fps 50 --samples 12 --quality 17 --out out/astra-4k-silent
```

Append `--backend egl` for headless Linux. Add `--start 11.28 --end 12.28` for a short render around the golden wheels; software rendering is much slower than hardware. The default export has **no audio stream**. To render against a track you have permission to use, add `--audio path/to/your-track.wav`. The text defaults to “LET THERE BE LIGHT”; use `--chinese-font path/to/NotoSerifSC.ttf` (or a TTC with the appropriate `--chinese-index`) to restore “要有光”.

## Prompts and credits

The [archived ImageGen prompts](docs/art-direction.txt) cover the sea, the firmament, the wings, Babel and the hand; the iris plate is included, but its exact prompt wasn't saved in the supplied archive. English manuscript text was written for the film rather than reproduced from a Bible translation.

Original code: [MIT](LICENSE). Fonts: Cinzel and Cormorant Garamond, SIL OFL 1.1. See [asset credits](ASSET-LICENSES.md) for the artwork scope, font licenses and soundtrack provenance.

[Render verification and limitations](docs/verification.md).
