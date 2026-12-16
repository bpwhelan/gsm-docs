---
title: Longplay Recording
sidebar_label: Longplay Recording
slug: /features/longplay
description: Record full gameplay sessions with automatically synced Japanese/target-language .srt subtitle files for rewatching in mpv or passive immersion.
---

# Longplay Recording

Want to rewatch your favorite story moments later with clickable subtitles, turn a playthrough into passive listening material, or review an entire visual novel chapter in **mpv** or **asbplayer**?

**Longplay Recording** automatically writes a **synchronized `.srt` subtitle file** alongside your OBS gameplay recording — timing every captured line of dialogue to the exact second it appeared on screen!

<ImageFrame
  src="/img/features/longplay/longplay-demo.png"
  alt="Playing back a recorded gameplay video in mpv with GSM's synchronized Japanese SRT subtitles"
  caption="Play back your recorded gameplay in mpv or asbplayer with synced, selectable subtitles."
  badge="Longplay Output"
/>

---

## How to Enable Longplay

1. Open **Settings → Mining → Features → General**.
2. Turn on **Longplay Recording** (`Generate Longplay`).
3. **Restart GSM** for the setting to take effect.
4. Make sure you are using **OBS Studio** capture mode and have a recording output folder configured in OBS (**Settings → Output → Recording Path**).

---

## What Happens Automatically

1. **Start recording in OBS** (or let GSM manage your recording session) while your game and text capture (Hook, OCR, or Speech) are running.
2. Every line GSM receives is written with exact relative timestamps to a UTF-8 `.srt` subtitle track (each cue starts when the line arrives and ends cleanly right before the next line).
3. **Recording splits handled seamlessly**: If OBS automatically splits a long recording into multiple files (by file size or duration), GSM carries pending cues smoothly across the split and pairs a fresh `.srt` file with each video segment!
4. **Clean auto-renaming when you stop**: When recording stops, GSM prefixes both the video file and its matching `.srt` file with your sanitized game title (for example, `TrailsInTheSky_2026-12-16_20-15-00.mkv` and `.srt`) so your video player loads the subtitles automatically!

<ImageFrame
  src="/img/features/longplay/srt-example.png"
  alt="File explorer showing a recorded gameplay video paired with its matching .srt subtitle file"
  caption="Your gameplay video and synced .srt subtitle file sit side-by-side ready for mpv, VLC, or asbplayer."
  width="520px"
/>

---

## Tips & Good Things to Know

- **Disk space**: Longplay records full continuous video, which uses far more storage than the temporary Replay Buffer. If you plan to record hours of gameplay, consider lowering OBS recording resolution/FPS (e.g., 720p at 30 FPS) or enabling hardware encoding (NVENC / QSV / AMF / VideoToolbox).
- **Avoid cropping mid-recording**: Applying a new Capture Preview crop while a Longplay recording is active restarts capture and splits your Longplay into a new file.
- **Re-mining from recordings**: Open your `.mkv`/`.mp4` + `.srt` pair in **asbplayer** or **mpv + mpvacious** to mine lines later on a laptop or rewatch favorite scenes with instant Yomitan lookups!
