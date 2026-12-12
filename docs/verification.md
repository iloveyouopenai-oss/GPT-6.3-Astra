# Render verification

Release tests were run with Python 3.12, the pinned requirements, Mesa llvmpipe via EGL, and FFmpeg/libx264 on Linux.

- Rendered all 11 shots as 1280 × 720 stills at representative times, using the multi-sample path. The README stills are from those renders.
- Rendered the complete silent timeline at 1280 × 720 and checked it with FFprobe: H.264 at 50 fps, 929 frames, 18.58 seconds, and no audio stream.
- Rendered and encoded a two-frame 3840 × 2160 smoke clip at 50 fps with `--samples 12`; FFprobe found only the H.264 video stream. The entire timeline was **not** rendered at 4K.
- Checked the optional audio path with a locally generated test tone plus a system Noto Serif CJK font. FFprobe found H.264 video and AAC audio. The copyrighted score was not used for testing.
- Native Windows and NVIDIA NVENC were not tested for this release.
