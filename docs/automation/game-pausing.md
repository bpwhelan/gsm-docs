---
title: Game Pausing
sidebar_label: Game Pausing
slug: /features/game-pausing
description: Experimental Windows & Linux feature that freezes unpausable games and cutscenes while you look up words or review Anki cards — with strict built-in safety rails.
---

# Game Pausing (Experimental)

Ever hit a great sentence during an unpausable cutscene or timed dialogue box and scramble to look up a word before the line vanishes? **Game Pausing** temporarily suspends your game's process the moment you trigger a lookup or pause hotkey, then resumes it smoothly the moment you finish!

Even better: GSM tracks exactly how long the game was paused and **automatically removes the frozen pause gap from your Anki replay audio** so your voice clips stay spotless.

<VideoTutorial
  title="Game Pausing With the In-Game Overlay"
  src="/img/features/gamepausing/Game_Pausing_Demo.mp4"
  autoPlay
  loop
  caption="Pausing an unpausable cutscene automatically while looking up a word in the overlay, then resuming seamlessly."
/>

:::danger[Read Before Enabling — Offline Single-Player Games Only!]
Game Pausing is **very experimental** and suspends the game process at the OS level (`NtSuspendProcess` on Windows, `SIGSTOP` on Linux):
- **NEVER use on online, multiplayer, or anti-cheat games** (EAC, BattlEye, Vanguard, VAC, etc.) — suspending a protected process can trigger anti-cheat bans.
- Some games may freeze, lose audio sync, or crash when suspended and resumed. Save often while testing a new game.
- **Supported on Windows and Linux** (including Wine/Proton games). Not available on macOS.
:::

---

## How to Enable & Configure It

1. Open **Settings → Mining → Features → Game pausing**.
2. Toggle **Enable Game Pausing** on and confirm the experimental safety dialog.
3. Choose when you want GSM to pause automatically:
   - **Pause for manual overlay lookups** — Pauses when you hold/toggle Push-to-Show in the overlay.
   - **Pause for text feed lookups** — Pauses when you invoke the text feed lookup hotkey.
   - **Pause during gamepad navigation** — Freezes the game whenever you enter [Gamepad Navigation](/docs/features/overlay-gamepad) (`LB` / `Back`).
   - **Pause during Anki confirmation** — Pauses while the Card Review window is open.
4. Set a **Manual Pause Hotkey** (keyboard and/or gamepad button) under **Settings → Mining → Hotkeys → Pause the game** if you want to freeze any moment on demand.

---

## Built-In Safety Rails

GSM enforces several strict protections so you can never accidentally freeze Windows, your desktop, or leave a game stuck suspended:

- **Locked Game EXE Check**: GSM requires the target process to match your active captured game executable — it will never blindly suspend random foreground apps.
- **68-Entry Critical System Denylist**: Windows/Linux system processes, desktop compositors, Steam, OBS, GSM itself, browsers, and Discord are hardcoded on a protected denylist (and you can add your own custom entries).
- **Mandatory Auto-Resume Timer (`30s` default, configurable `5–300s`)**: Even if you forget to unpause, GSM automatically resumes the game after the timer expires.
- **Automatic Resume on Switch or Exit**: Switching scenes, changing target windows, or exiting GSM immediately resumes any suspended game.
- **Crash Recovery**: GSM records the currently suspended process ID to disk (`suspended_pids.json`), so even if GSM were to crash unexpectedly, restarting GSM automatically unfreezes the orphaned game!

---

## Linux Notes

On Linux, GSM detects both native Linux games and Wine/Proton executables automatically. If a complex launcher wrapper causes GSM to see the wrong process, you can explicitly set the **Linux target process** for that scene in Game Pausing settings.

---

## Quick Troubleshooting

- **Nothing happens when I trigger pause?** Check that **Game Pausing** is enabled in the active mining profile, you are on Windows or Linux, your game is actively captured in GSM, and the game isn't on the denylist (note: if the game runs as Administrator on Windows, GSM also needs to run as Administrator).
- **Game resumed by itself while I was reading a long dictionary entry?** That's the **Auto-Resume** safety timer (default 30 seconds). Increase **Auto-Resume Seconds** up to `300s` under **Settings → Mining → Features → Game pausing**.
