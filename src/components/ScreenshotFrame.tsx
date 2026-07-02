import { useState } from "react";
import styles from "../styles/landing.module.css";

type ScreenshotFrameProps = {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
};

// Alterações: frame reutilizável para screenshots da landing com fallback quando a imagem não carrega
export default function ScreenshotFrame({
  src,
  alt,
  caption,
  className,
}: ScreenshotFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={className}>
      <div className={styles.screenshotFrame}>
        {failed ? (
          <div className={styles.screenshotFallback} role="img" aria-label={alt}>
            Captura: {alt}
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            className={styles.screenshotImage}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      {caption && <figcaption className={styles.screenshotCaption}>{caption}</figcaption>}
    </figure>
  );
}
