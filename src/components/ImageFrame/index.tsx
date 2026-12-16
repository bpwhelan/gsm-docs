import React, { useEffect, useState } from 'react';
import styles from './styles.module.css';

interface ImageFrameProps {
  src: string;
  alt: string;
  caption?: string;
  width?: string | number;
  badge?: string;
  zoomable?: boolean;
}

export default function ImageFrame({
  src,
  alt,
  caption,
  width,
  badge,
  zoomable = true,
}: ImageFrameProps): React.ReactElement {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomed]);

  return (
    <>
      <figure className={styles.figure}>
        <div
          className={`${styles.frame} ${zoomable ? styles.zoomable : ''}`}
          style={width ? { maxWidth: width } : undefined}
          onClick={zoomable ? () => setZoomed(true) : undefined}
          role={zoomable ? 'button' : undefined}
          tabIndex={zoomable ? 0 : undefined}
          aria-label={zoomable ? `Zoom image: ${alt}` : undefined}
          onKeyDown={
            zoomable
              ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setZoomed(true);
                  }
                }
              : undefined
          }
        >
          <img src={src} alt={alt} className={styles.image} loading="lazy" />
          {zoomable && <span className={styles.zoomHint}>Click to expand</span>}
        </div>
        {(badge || caption) && (
          <figcaption className={styles.caption}>
            {badge && <span className={styles.captionBadge}>{badge}</span>}
            {caption && <span>{caption}</span>}
          </figcaption>
        )}
      </figure>

      {zoomed && (
        <div
          className={styles.lightboxBackdrop}
          onClick={() => setZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={() => setZoomed(false)}
            aria-label="Close expanded image"
          >
            ✕
          </button>
          <img
            src={src}
            alt={alt}
            className={styles.lightboxImage}
            onClick={(e) => e.stopPropagation()}
          />
          {caption && <div className={styles.lightboxCaption}>{caption}</div>}
        </div>
      )}
    </>
  );
}
