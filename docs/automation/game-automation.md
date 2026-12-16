---
title: Game Automation, Launcher & Background Hooks
sidebar_label: Game Automation & Launcher
slug: /features/autolauncher
description: Automate per-game OCR, Overlay, scene switching, game launching (Steam, Yuzu, Locale Emulator, Special K), auto-mute, and background input hooks.
---

# Game Automation, Launcher & Background Hooks

Stop switching scenes, starting OCR, opening the overlay, and attaching hooks on every launch. **Game Automation** and **Home** turn it into a zero-click setup.

<ImageFrame
  src="/img/desktop/game-automation-en.png"
  alt="GSM Game Automation tab with per-scene OCR Mode, Overlay auto-launch, and Automatic Scene Switching"
  caption="Set per-game OCR auto-start, overlay behavior, and automatic scene switching."
  badge="Game Automation"
/>

---

## 1. Per-Game Scene Automation (**Game Automation** Tab)

Select a game (scene); GSM saves its rules automatically:

- **OCR Mode**:
  - **None** — Never auto-start OCR (text-hooked games).
  - **Auto OCR** — Starts continuous OCR when active; stops after 3 minutes idle.
  - **Manual OCR** — Keeps OCR hotkeys (`Ctrl+Shift+M`, `Ctrl+Shift+G`, `Ctrl+Shift+O`) ready at near-zero idle CPU.
- **Open and Close Overlay With Active Game**: Opens the In-Game Overlay on launch and closes it on switch-away. *(Greyed out if global **Run on startup** or **Open and close with active game** is enabled on Home/Shared settings; your per-game choice stays saved.)*
- **Native Capture Window Priority**: Match by Window Title, Executable Name, or Window Class.

:::tip[Your manual controls always win!]
Clicking **Stop OCR** or stopping a text hook suppresses auto-restart for that game until you switch scenes or restart it manually.
:::

### Shared Automation Options

Click **Shared settings** in the Game Automation sidebar:
- **Turn On Manual OCR For All Profiles**: Keeps the one-shot cropper and manual OCR hotkeys active with no game running (sends to text feed/clipboard without touching Anki).
- **Ignore Active OBS Scene For OCR**: Stops OBS scene changes from restarting auto-OCR.

---

## 2. Automatic Scene Switching (Windows)

A lightweight foreground window hook switches GSM's scene, profile, OCR, and Overlay as you switch games:

1. Open **Game Automation → Scene automation → Automatic Scene Switching**.
2. Check **Switch to this scene when its window is active**.
3. Click **Use Capture Source** (auto-fills from your captured window), or type a title snippet and pick **Match anywhere / Match exactly / Starts with / Ends with** (no regex needed).
4. Click **Test Current Window**. If two scenes match, GSM shows a picker.

---

## 3. Built-In Game Launcher (Windows)

Click **Launch options** next to **Launch game** at the top of **Home**:

- **Automatic Executable Detection**: Remembers captured `.exe` paths (or use **Detect from running game** / **Browse**).
- **Direct & Steam Launch**: Auto-detects Steam games and launches via Steam unless a custom launcher is set.
- **Yuzu / Switch Emulators**: Set **Launch with** to **Yuzu**, choose the emulator `.exe` and ROM, and GSM passes `-g <rom>`. *(For Yuzu, Ryujinx, Citron, Eden, Suyu, and Sudachi, GSM polls the title every 500 ms so Switch Title IDs auto-load the matching Agent script.)*
- **Custom Launchers (Locale Emulator, Special K / SKIF, etc.)**: Set **Custom launcher (optional)** and **Launcher arguments** with `{game}` and `{args}`:
  - Default template: `"{game}" {args}`
  - **Locale Emulator (`LEProc.exe`)**: `-run "{game}" {args}`
- **Safe Elevation**: Even when GSM runs as Administrator, **Launch game** starts games unelevated via Windows Explorer.

---

## 4. Game Background Hooks & Auto-Mute (Windows)

Under **Home → Game options → Game hook (experimental)**, two fixes help **offline single-player games without anti-cheat**:

1. **Keep rendering when unfocused**: Stops games freezing or pausing when alt-tabbing to Anki, browsers, or Card Review.
2. **Block gamepad input when unfocused**: Blocks **XInput** and **DirectInput 8** during [Gamepad Navigation](/docs/features/overlay-gamepad) so D-pad or `A` lookups don't control the game.

:::warning[Important limitations for Game Background Hooks]
- Saved **per executable path** (never global). **Never use on online or anti-cheat games.**
- **Incompatible with Special K**: Refuses to attach if Special K is loaded.
- Does not intercept Raw Input / HID, native Steam Input, or GameInput (shows *No supported controller API detected yet*).
- Unchecking disables immediately; unloading the hook DLL requires restarting the game.
:::

- **Game Auto-Mute**: Mutes game BGM when minimized, covered, or via hotkey. Enable in capture/audio settings (OBS and Native Capture; browsers require opt-in so YouTube/Spotify aren't muted).

---

## 5. Legacy External Text Hook Launcher

Need standalone Agent, Textractor, or LunaTranslator? **Legacy Text Hook Launcher** (bottom of Game Automation) and **Shared settings → Tool Paths (Legacy)** support paths, launch delays (`0–300s`), Agent scripts, and minimized launch.

Most users should use built-in **[Texthook / Agent](/docs/features/text-hook)** instead — zero external downloads and automatic hook saving.
