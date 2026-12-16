import React from 'react';
import { Clapperboard, Clock, Play } from 'lucide-react';
import styles from './styles.module.css';

interface VideoTutorialProps {
  title: string;
  src?: string;
  youtubeId?: string;
  caption?: string;
  duration?: string;
  poster?: string;
  autoPlay?: boolean;
  loop?: boolean;
  /** Used when rendering an intentional placeholder waiting for a recorded clip */
  placeholder?: boolean;
  description?: string;
  targetPath?: string;
  shots?: string[];
}

export default function VideoTutorial({
  title,
  src,
  youtubeId,
  caption,
  duration,
  poster,
  autoPlay = false,
  loop = false,
  placeholder = false,
  description,
  targetPath,
  shots,
}: VideoTutorialProps): React.ReactElement {
  if (placeholder || (!src && !youtubeId)) {
    return (
      <div className={styles.placeholderCard} role="region" aria-label={title}>
        <div className={styles.placeholderHeader}>
          <div className={styles.playPill} aria-hidden="true">
            <Clapperboard size={18} />
          </div>
          <div className={styles.placeholderMeta}>
            <div className={styles.placeholderEyebrow}>
              <span>Video Walkthrough Placeholder</span>
              {duration && (
                <span className={styles.durationBadge}>
                  <Clock size={12} /> {duration}
                </span>
              )}
            </div>
            <div className={styles.placeholderTitle}>{title}</div>
          </div>
        </div>

        {description && <p className={styles.placeholderDesc}>{description}</p>}

        {(shots?.length || targetPath) && (
          <details className={styles.recorderNotes}>
            <summary>Recording notes &amp; drop-in path</summary>
            <div className={styles.recorderBody}>
              {shots && shots.length > 0 && (
                <ol className={styles.shotList}>
                  {shots.map((shot, idx) => (
                    <li key={idx}>{shot}</li>
                  ))}
                </ol>
              )}
              {targetPath && (
                <p className={styles.dropPath}>
                  Drop recording at <code>{targetPath}</code> (or pass <code>youtubeId=&quot;...&quot;</code>) and remove <code>placeholder</code>.
                </p>
              )}
            </div>
          </details>
        )}
      </div>
    );
  }

  return (
    <figure className={styles.figure}>
      <div className={styles.mediaHeader}>
        <span className={styles.mediaTitle}>
          <Play size={14} className={styles.mediaIcon} /> {title}
        </span>
        {duration && (
          <span className={styles.durationBadge}>
            <Clock size={12} /> {duration}
          </span>
        )}
      </div>

      {youtubeId ? (
        <div className={styles.embedRatio}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      ) : (
        <div className={styles.videoShell}>
          <video
            src={src}
            poster={poster}
            controls={!autoPlay}
            autoPlay={autoPlay}
            muted={autoPlay}
            loop={loop || autoPlay}
            playsInline
            preload="metadata"
            className={styles.video}
          >
            Your browser does not support embedded videos.
          </video>
        </div>
      )}

      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
