---
title: Mining Hard-Subbed Videos & Streams
sidebar_label: Mining Hard-Subbed Content
slug: /guides/mining-hard-subbed-content
description: Mine Anki cards with audio and screenshots from YouTube, Twitch, anime streams, or local video files that have burned-in subtitles.
---

# Mining Hard-Subbed Videos & Streams

Watching a Japanese YouTube video with burned-in captions, a Twitch playthrough, or a hard-subbed drama where you can't download an `.srt` file? You can use GSM's **OCR + Replay Buffer** to mine hard-subbed video just like a video game!

<ImageFrame
  src="/img/guides/hard-subbed-content.png"
  alt="Example of a YouTube video with burned-in Japanese hard subtitles"
  caption="Hard-subbed videos, variety shows, and streams can be mined cleanly using GSM's OCR."
/>

---

## Step 1: Capture Your Browser or Video Player

<Steps>

### Open your video window

Open the video in a browser (Chrome, Edge, Brave, Firefox) or a local media player like **mpv** or **VLC**. Keep the window visible (not minimized).

:::warning[Black screen on Netflix, Crunchyroll, or DRM streams?]
Browsers protect DRM video inside GPU hardware compositing, which causes capture tools to show a black rectangle. Turn **OFF** **Use graphics acceleration / Hardware Acceleration** in your browser settings and restart your browser so the video captures cleanly.
:::

### Add the window in GSM

On GSM's **Home** tab, click **`+ Add a game`** and pick your browser or media player window.

- **OBS Mode tip**: If you prefer capturing only the video area instead of your browser tabs and URL bar, open OBS, right-click the window source → **Transform → Edit Transform**, and crop off the browser UI (or use GSM's interactive **Capture Preview Crop**!).
- **Native Capture tip (Windows)**: Picking the browser window in Native Capture automatically isolates that browser's audio via WASAPI process loopback.

<ImageFrame
  src="/img/guides/obs-window-capture.png"
  alt="OBS Window Capture configured on a browser window"
  caption="When using OBS mode, Window Capture with Windows 10 (1903 and up) capture method works reliably for browsers and video players."
  width="640px"
/>

### Draw your OCR box over the subtitle zone

Open GSM's **OCR** tab, open the Area Selector (or edit inline), and draw a **green box** tightly around where the hard-coded subtitles appear.

- **Important**: If you cropped the browser window in OBS, keep in mind that the OCR preview matches your capture source — simply align the green box over the subtitle area shown inside the Area Selector preview.
- Keep your box snug around the subtitles so moving video backgrounds don't trick OCR into re-scanning every frame!

### Start Auto OCR & play!

1. Select **Screen AI (Default)** or **Google Lens** (great for colorful/stylized YouTube captions).
2. Set **Scan Speed** to **Normal (`0.5s`)** or **Fast (`0.2s`)** for fast-paced talking.
3. Click **Start Auto OCR** and press play on your video!
4. Look up words in the **Home Reading Pane**, **Text Feed**, or **In-Game Overlay** and mine cards just like normal — GSM trims the exact spoken voice line and captures a crisp video frame!

</Steps>

:::tip[Best Results for Stylized YouTube / Variety Show Text]
YouTube editors love bold outlines, rotating text, and flashy colors. If offline **Screen AI** misses stylized captions, try **MeikiOCR** (for Japanese) or **Google Lens** (online) in the OCR tab, and add an **orange Exclusion box** over channel watermarks or corner logos!
:::
