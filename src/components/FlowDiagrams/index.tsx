import React from 'react';
import Link from '@docusaurus/Link';
import { ArrowDown, ArrowRight, CheckCircle2, Gamepad2, Mic, ScanText, Terminal } from 'lucide-react';
import styles from './styles.module.css';

interface DecisionFlowProps {
  locale?: 'en' | 'ja';
}

export function TextSourceDecisionFlow({ locale = 'en' }: DecisionFlowProps): React.ReactElement {
  const isJa = locale === 'ja';

  const t = isJa
    ? {
        start: 'プレイするゲームを選ぶ',
        q1: 'PC 版 VN・RPG ツクール・Wine/Proton・Switch エミュレーター？',
        yesWinLinux: 'はい (Win / Linux)',
        noOther: 'いいえ (3D・家庭用・macOS)',
        tryHook: '内蔵テキストフックを試す',
        tryHookSub: 'LunaHook · Textractor · Agent',
        qClean: 'きれいに取得できた？',
        yes: 'はい',
        no: 'いいえ',
        done: '完了 — 即時・100% 正確',
        doneSub: '誤字ゼロ・低負荷で快適',
        qSub: '画面に字幕やテキストがある？',
        yesSub: 'はい',
        voiceOnly: '音声のみ',
        useOcr: '内蔵 OCR を使う',
        useOcrSub: 'ScreenAI · OneOCR · MeikiOCR · Lens',
        useSpeech: '音声認識を試す',
        useSpeechSub: 'Windows · 実験的機能',
      }
    : {
        start: 'Pick your game',
        q1: 'PC VN, RPG Maker, Wine/Proton, or Switch emulator?',
        yesWinLinux: 'Yes (Win / Linux)',
        noOther: 'No (3D, Console, macOS)',
        tryHook: 'Try Built-In Text Hooking',
        tryHookSub: 'LunaHook · Textractor · Agent',
        qClean: 'Clean dialogue found?',
        yes: 'Yes',
        no: 'No',
        done: 'Done — instant, 100% accurate',
        doneSub: 'Zero OCR typos & minimal CPU',
        qSub: 'On-screen subtitles or text boxes?',
        yesSub: 'Yes',
        voiceOnly: 'Voice only',
        useOcr: 'Use Built-In OCR',
        useOcrSub: 'ScreenAI · OneOCR · MeikiOCR · Lens',
        useSpeech: 'Try Speech Recognition',
        useSpeechSub: 'Windows · Experimental',
      };

  return (
    <div className={styles.diagramCard} role="region" aria-label={t.start}>
      <div className={styles.decisionTree}>
        {/* Start */}
        <div className={styles.startNode}>
          <Gamepad2 size={16} />
          <span>{t.start}</span>
        </div>

        <div className={styles.vArrow} aria-hidden="true">
          <div className={styles.vLine} />
          <ArrowDown size={15} />
        </div>

        {/* Question 1 */}
        <div className={styles.questionNode}>{t.q1}</div>

        {/* Split 1 */}
        <div className={styles.branchGrid}>
          {/* Left Branch: Text Hooking */}
          <div className={styles.branchCol}>
            <div className={styles.branchLineTop} aria-hidden="true" />
            <span className={`${styles.branchPill} ${styles.pillYes}`}>{t.yesWinLinux}</span>
            <div className={styles.vArrowSm} aria-hidden="true">
              <div className={styles.vLineSm} />
              <ArrowDown size={14} />
            </div>

            <Link to="/docs/features/text-hook" className={`${styles.actionNode} ${styles.nodeBlue}`}>
              <div className={styles.nodeTitle}>
                <Terminal size={15} />
                <span>{t.tryHook}</span>
              </div>
              <div className={styles.nodeSub}>{t.tryHookSub}</div>
            </Link>

            <div className={styles.vArrowSm} aria-hidden="true">
              <div className={styles.vLineSm} />
              <ArrowDown size={14} />
            </div>

            <div className={styles.questionNodeSm}>{t.qClean}</div>

            <div className={styles.subBranchGrid}>
              <div className={styles.branchCol}>
                <span className={`${styles.branchPill} ${styles.pillYes}`}>{t.yes}</span>
                <div className={styles.vArrowSm} aria-hidden="true">
                  <div className={styles.vLineSm} />
                  <ArrowDown size={14} />
                </div>
                <div className={`${styles.resultNode} ${styles.nodeGreen}`}>
                  <div className={styles.nodeTitle}>
                    <CheckCircle2 size={15} />
                    <span>{t.done}</span>
                  </div>
                  <div className={styles.nodeSub}>{t.doneSub}</div>
                </div>
              </div>

              <div className={styles.branchCol}>
                <span className={`${styles.branchPill} ${styles.pillMuted}`}>{t.no}</span>
                <div className={styles.vArrowSm} aria-hidden="true">
                  <div className={styles.vLineSm} />
                  <ArrowDown size={14} />
                </div>
                <div className={styles.redirectTag}>
                  <span>{isJa ? '→ 右の OCR / 音声認識へ' : '→ Fall back to OCR / Speech'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Branch: OCR or Speech */}
          <div className={styles.branchCol}>
            <div className={styles.branchLineTop} aria-hidden="true" />
            <span className={`${styles.branchPill} ${styles.pillMuted}`}>{t.noOther}</span>
            <div className={styles.vArrowSm} aria-hidden="true">
              <div className={styles.vLineSm} />
              <ArrowDown size={14} />
            </div>

            <div className={styles.questionNodeSm}>{t.qSub}</div>

            <div className={styles.subBranchGrid}>
              <div className={styles.branchCol}>
                <span className={`${styles.branchPill} ${styles.pillYes}`}>{t.yesSub}</span>
                <div className={styles.vArrowSm} aria-hidden="true">
                  <div className={styles.vLineSm} />
                  <ArrowDown size={14} />
                </div>
                <Link to="/docs/features/ocr" className={`${styles.actionNode} ${styles.nodeBlue}`}>
                  <div className={styles.nodeTitle}>
                    <ScanText size={15} />
                    <span>{t.useOcr}</span>
                  </div>
                  <div className={styles.nodeSub}>{t.useOcrSub}</div>
                </Link>
              </div>

              <div className={styles.branchCol}>
                <span className={`${styles.branchPill} ${styles.pillGold}`}>{t.voiceOnly}</span>
                <div className={styles.vArrowSm} aria-hidden="true">
                  <div className={styles.vLineSm} />
                  <ArrowDown size={14} />
                </div>
                <Link to="/docs/features/windows-speech-recognition" className={`${styles.actionNode} ${styles.nodeGold}`}>
                  <div className={styles.nodeTitle}>
                    <Mic size={15} />
                    <span>{t.useSpeech}</span>
                  </div>
                  <div className={styles.nodeSub}>{t.useSpeechSub}</div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GsmLoopDiagram({ locale = 'en' }: DecisionFlowProps): React.ReactElement {
  const isJa = locale === 'ja';

  const steps = isJa
    ? [
        { title: 'ゲームをプレイ', sub: 'OBS / ネイティブキャプチャ', accent: 'default' },
        { title: 'セリフを取得', sub: 'フック · OCR · 音声認識', accent: 'blue' },
        { title: '単語を検索', sub: 'オーバーレイ · ホーム欄', accent: 'blue' },
        { title: 'Anki カード作成', sub: 'Yomitan · OwOtan · Hachidori', accent: 'blue' },
        { title: '自動でカード強化', sub: '音声 · スクショ · AI 翻訳', accent: 'green' },
      ]
    : [
        { title: 'Your Game', sub: 'OBS or Native Capture', accent: 'default' },
        { title: 'Capture Dialogue', sub: 'Hook · OCR · Speech', accent: 'blue' },
        { title: 'Look Up Words', sub: 'Overlay · Home Feed', accent: 'blue' },
        { title: 'Create Anki Card', sub: 'Yomitan · OwOtan · Hachidori', accent: 'blue' },
        { title: 'Auto-Enhanced Card', sub: 'Audio · Screenshot · AI', accent: 'green' },
      ];

  const statsLabel = isJa
    ? { title: '読書統計を自動記録', sub: '文字数 · 速度 · 漢字グリッド · 目標' }
    : { title: 'Immersion Stats Logged Automatically', sub: 'Characters · Reading Speed · Kanji Grids · Goals' };

  return (
    <div className={styles.diagramCard} role="region" aria-label={isJa ? 'GSM の流れ' : 'How GSM works'}>
      <div className={styles.loopRow}>
        {steps.map((step, idx) => (
          <React.Fragment key={step.title}>
            <div
              className={`${styles.loopNode} ${
                step.accent === 'green'
                  ? styles.nodeGreen
                  : step.accent === 'blue'
                    ? styles.nodeBlue
                    : styles.nodeNeutral
              }`}
            >
              <div className={styles.loopTitle}>{step.title}</div>
              <div className={styles.loopSub}>{step.sub}</div>
            </div>
            {idx < steps.length - 1 && (
              <span className={styles.loopArrow} aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className={styles.statsFooter}>
        <span className={styles.statsDot} aria-hidden="true" />
        <strong>{statsLabel.title}:</strong>
        <span>{statsLabel.sub}</span>
      </div>
    </div>
  );
}
