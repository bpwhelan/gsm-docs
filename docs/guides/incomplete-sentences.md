---
title: Fixing Incomplete Sentences in Yomitan
sidebar_label: Incomplete Sentences (Yomitan)
slug: /guides/incomplete-sentences
description: Stop Yomitan from cutting off Japanese sentences early at punctuation marks like 「。」, 「？」, or 「！」 when mining from GSM.
---

# Fixing Incomplete Sentences in Yomitan

Ever mine a multi-sentence line like `「大丈夫？ きっと、うまくいくよ。」` and notice that Anki only received `「大丈夫？` instead of the full line?

That happens because **Yomitan's default sentence parser stops at the first `。`, `？`, or `！` it sees** — even when GSM sent the complete line! Fixing this takes about 2 minutes and works for both GSM's built-in Yomitan and external browser Yomitan.

---

## Step 1: Create a Dedicated GSM Profile in Yomitan

Making a separate profile ensures this setting only applies to GSM (so normal web browsing / Wikipedia lookups still stop at sentence periods).

1. Open **Yomitan Settings**:
   - **Built-in GSM Yomitan**: Go to **Settings → Desktop → Dictionary → Open reader settings** (or press <KeyCombo keys="Alt+Shift+Y" /> in the overlay).
   - **External Browser Yomitan**: Click the Yomitan extension icon → gear icon.
2. Scroll to **Profile → Configure Profiles…** and click **Add** (name it `GSM`).
3. If you're using **External Browser Yomitan** with GSM's browser Text Feed, add a **Condition** to the `GSM` profile:
   - Type: **URL** → **Matches RegExp**
   - Value: `^http://(localhost|127\.0\.0\.1):7275/texthooker(?:[/?#]|$)`
   *(Note: GSM's default port is **`7275`**, updated from legacy `55000`.)*
4. Switch your **Editing Profile** at the top of Yomitan Settings to **`GSM`**.

---

## Step 2: Set Sentence Termination to "Newlines Only"

1. With your **`GSM`** profile active in Yomitan Settings, scroll down to **Parsing**.
2. Click **Configure sentence parsing…**
3. Change **Sentence termination characters** from *Quotes and punctuation* to **`Newlines only`**.

Now Yomitan grabs the **entire dialogue line** — including multiple sentences and quotation marks — every single time you mine a word!

---

## Step 3: Still Splitting Across Line Breaks Inside a Dialogue Box?

Some Japanese games insert hard line breaks (`\n`) in the middle of a single spoken sentence so it fits inside a narrow text box:

```text
窓の向こうで、雨が静かに
降っている。
```

With **Newlines only** active, Yomitan will treat those two lines as separate sentences unless the line break is removed. Fix this cleanly inside GSM:

1. Open GSM's **Text Processing** tab.
2. Enable **`Remove Newlines`** (and place it *below* `Target Language Filter` if you use that too).
3. Verify in **Live Preview** that multi-line text joins cleanly into one smooth sentence!

*(Alternatively, in the OCR tab under **Text output**, uncheck **Keep line breaks** for Auto OCR.)*
