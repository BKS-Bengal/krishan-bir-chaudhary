'use client';

import { useEffect, useRef, useState } from 'react';

export default function EventClip({ src, poster, label }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Errors raised before hydration are not delivered to React handlers.
    if (video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      setFailed(true);
    }
  }, []);

  if (failed) {
    return (
      <div className="nc-video-fallback" role="status">
        <p>The event video clip could not be loaded here.</p>
        <a className="text-link" href={src} target="_blank" rel="noopener noreferrer">
          Open the video file →
        </a>
      </div>
    );
  }

  return (
    <video
      ref={ref}
      className="nc-video"
      controls
      playsInline
      preload="metadata"
      poster={poster}
      width={1024}
      height={576}
      aria-label={label}
      onError={() => setFailed(true)}
    >
      <source src={src} type="video/mp4" onError={() => setFailed(true)} />
      <a href={src}>Open the event video clip</a>
    </video>
  );
}
