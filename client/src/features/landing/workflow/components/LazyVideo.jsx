import { useEffect, useRef, useState } from "react";
import styled from "styled-components";

const StyledVideo = styled.video`
  width: 100%;
  height: auto;
`;

function LazyVideo({ src, poster, priority = false }) {
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(priority);

  useEffect(() => {
    if (shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }, // start loading just before it scrolls into view
    );

    observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <StyledVideo
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload={priority ? "auto" : "none"}
    />
  );
}

export default LazyVideo;
