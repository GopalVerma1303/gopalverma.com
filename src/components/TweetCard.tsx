import React, { useEffect, useRef } from "react";
import { Tweet, TweetProps } from "react-tweet";
import styles from "./TweetCard.module.css";

export function TweetCard(props: TweetProps) {
  const tweetRef = useRef<HTMLDivElement>(null);

  const setupVideo = (video: HTMLVideoElement) => {
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.controls = false;

    // Force play the video
    video.play().catch((error) => {
      console.error("Error attempting to play video:", error);
    });
  };

  const removePlayButton = (element: HTMLElement) => {
    const selectors = [
      '[data-testid="playButton"]',
      ".r-1p0dtai",
      ".r-1ei5mc7",
      ".r-1d2f490",
      ".r-u8s1d",
      ".r-zchlnj",
      ".r-ipm5af",
      '.r-1awozwy[style*="opacity"]',
      '[role="button"]',
      ".css-1dbjc4n",
      ".css-18t94o4",
      ".css-4rbku5",
    ];

    selectors.forEach((selector) => {
      element.querySelectorAll(selector).forEach((el) => {
        if (el instanceof HTMLElement) {
          el.style.display = "none";
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          el.style.pointerEvents = "none";
          el.setAttribute("aria-hidden", "true");
          el.innerHTML = ""; // Remove any child elements
        }
      });
    });

    // Remove any inline styles that might be showing the play button
    element.querySelectorAll(".r-1awozwy").forEach((el) => {
      if (el instanceof HTMLElement) {
        el.style.removeProperty("opacity");
      }
    });
  };

  useEffect(() => {
    const tweetElement = tweetRef.current;
    if (tweetElement) {
      const observer = new MutationObserver((mutations) => {
        mutations.forEach(() => {
          removePlayButton(tweetElement);
          const videos = tweetElement.querySelectorAll("video");
          videos.forEach(setupVideo);
        });
      });

      observer.observe(tweetElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["style", "class"],
      });

      // Initial setup
      removePlayButton(tweetElement);
      const videos = tweetElement.querySelectorAll("video");
      videos.forEach(setupVideo);

      return () => observer.disconnect();
    }
  }, []);

  return (
    <div ref={tweetRef} className={styles.customTweet}>
      <Tweet {...props} />
    </div>
  );
}
