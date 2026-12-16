---
title: Game Automation, Launcher & Background Hooks
sidebar_label: Game Automation & Launcher
slug: /features/autolauncher
description: Automate per-game OCR, Overlay, scene switching, game launching (Steam, Yuzu, Locale Emulator, Special K), auto-mute, and background input hooks.
---

# Game Automation, Launcher & Background Hooks

Once you've played a game once with GSM, you shouldn't have to manually switch scenes, start OCR, open the overlay, and attach hooks every single time you launch it. GSM's **Game Automation** tab and **Home** game controls turn your daily routine into a zero-click setup.

<ImageFrame
  src="/img/desktop/game-automation-en.png"
  alt="GSM Game Automation tab showing per-scene OCR Mode, Overlay auto-launch, and Automatic Scene Switching regex builder"
  caption="Configure per-game OCR auto-start, overlay behavior, and automatic window scene switching from the Game Automation tab."
  badge="Game Automation"
/>

---

## 1. Per-Game Scene Automation (**Game Automation** Tab)

Select a game (scene) and GSM saves its automation rules automatically:

- **OCR Mode**:
  - **None** — Never auto-start OCR for this game (great for text-hooked games).
  - **Auto OCR** — Starts continuous OCR automatically whenever this game becomes active (automatically stops after 3 minutes of capture inactivity).
  - **Manual OCR** — Keeps your OCR hotkeys (`Ctrl+Shift+M`, `Ctrl+Shift+G`, `Ctrl+Shift+O`) ready with near-zero idle CPU.
- **Open and Close Overlay With Active Game**: Automatically opens the In-Game Overlay when you start this game and closes it when you switch away. *(Note: if you enabled global **Run on startup** or global **Open and close with active game** on Home/Shared settings, the per-game checkbox is greyed out while preserving your per-game choice.)*
- **Native Capture Window Priority**: When using Native Capture, choose whether to match the window primarily by Window Title, Executable Name, or Window Class.

:::tip[Your manual controls always win!]
If you manually click **Stop OCR** or stop a text hook during a play session, GSM respects your decision and will **not** auto-restart it for that game until you switch to a different game scene or start it manually again.
:::

### Shared Automation Options

Click **Shared settings** in the Game Automation sidebar for global conveniences:
- **Turn On Manual OCR For All Profiles**: Keeps one-shot screen cropper & manual OCR hotkeys ready even when no game is active (lines captured outside an active game go to your text feed/clipboard without touching Anki mining).
- **Ignore Active OBS Scene For OCR**: Stops auto-launched OCR from restarting when you change OBS scenes.

---

## 2. Automatic Scene Switching (Windows)

On Windows, GSM uses a lightweight foreground window hook so switching games automatically switches GSM's active scene, profile, OCR, and Overlay!

1. Open **Game Automation → Scene automation → Automatic Scene Switching**.
2. Check **Switch to this scene when its window is active**.
3. Click **Use Capture Source** (fills the pattern automatically from your captured game window) — or type a title snippet and click **Match anywhere / Match exactly / Starts with / Ends with** to generate a clean pattern without knowing regex.
4. Click **Test Current Window** to verify it matches. If two scenes ever match the same window, GSM pops up a clean picker so you can choose which one to activate.

---

## 3. Built-In Game Launcher (Windows)

Right at the top of the **Home** tab, click **Launch options** next to **Launch game** to launch games directly from GSM!

- **Automatic Executable Detection**: Once you capture a game in GSM, GSM automatically remembers its `.exe` path (or click **Detect from running game** / **Browse**).
- **Direct & Steam Launch**: Recognizes Steam games automatically and launches them cleanly via Steam unless you specify a custom launcher.
- **Yuzu / Switch Emulators**: Switch **Launch with** to **Yuzu**, pick your emulator `.exe` and ROM file, and GSM passes `-g <rom>` automatically. *(Bonus: while Yuzu, Ryujinx, Citron, Eden, Suyu, or Sudachi is running, GSM checks the window title every 500 ms so Switch Title IDs automatically load the matching Agent script!)*
- **Custom Launchers (Locale Emulator, Special K / SKIF, etc.)**: Set **Custom launcher (optional)** and adjust **Launcher arguments** using `{game}` and `{args}`:
  - Default template: `"{game}" {args}`
  - **Locale Emulator (`LEProc.exe`)**: `-run "{game}" {args}`
- **Safe Elevation**: Even if GSM itself is running as Administrator, **Launch game** always starts your game unelevated as your normal desktop user via Windows Explorer.

---

## 4. Game Background Hooks & Auto-Mute (Windows)

Expand **Game options → Game hook (experimental)** on the left sidebar of the **Home** tab for two quality-of-life fixes aimed at **offline single-player games without anti-cheat**:

1. **Keep rendering when unfocused**: Stops stubborn PC games from freezing or pausing the instant you alt-tab to Anki, your browser, or GSM's Card Review window.
2. **Block gamepad input when unfocused**: Blocks **XInput** and **DirectInput 8** controller inputs from reaching the game while you're using GSM Overlay's [Gamepad Navigation](/docs/features/overlay-gamepad) — so pressing D-pad or `A` to look up a kanji doesn't accidentally advance dialogue or swing your sword!

:::warning[Important limitations for Game Background Hooks]
- Saved **per executable path** (never global). **Never use on online or anti-cheat games.**
- **Incompatible with Special K**: GSM automatically refuses to attach if Special K is already loaded in the game process.
- Does not intercept Raw Input / HID, native Steam Input, or GameInput (GSM shows *No supported controller API detected yet* if a game uses one of those).
- Unchecking the option disables the behavior right away, while fully unloading the hook DLL requires restarting the game.
:::

- **Game Auto-Mute**: Want game BGM to mute automatically whenever you minimize or cover the game window (or press a hotkey)? Enable **Game Auto-Mute** in capture/audio settings — works in both OBS and Native Capture modes! *(Browser windows require explicit opt-in so you don't accidentally mute YouTube or Spotify.)*

---

## 5. Legacy External Text Hook Launcher

If you still prefer launching an external standalone copy of Agent, Textractor, or LunaTranslator instead of GSM's built-in **Texthook / Agent** tab, the **Legacy Text Hook Launcher** section at the bottom of Game Automation (and **Shared settings → Tool Paths (Legacy)**) still supports setting paths, launch delays (`0–300s`), Agent scripts, and minimized launching.

For almost everyone, we recommend using the built-in **[Texthook / Agent](/docs/features/text-hook)** tab instead — it requires zero external downloads and auto-saves hooks cleanly.
