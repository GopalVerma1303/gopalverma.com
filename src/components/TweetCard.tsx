import React, { useEffect, useRef } from "react";
import { Tweet, TweetProps } from "react-tweet";
import styles from "./TweetCard.module.css";

export function TweetCard(props: TweetProps) {
  const tweetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tweetElement = tweetRef.current;
    if (tweetElement) {
      const videoElements = tweetElement.querySelectorAll("video");
      videoElements.forEach((video) => {
        video.setAttribute("autoplay", "");
        video.setAttribute("loop", "");
        video.setAttribute("muted", "");
        video.muted = true;
      });
    }
  }, []);

  return (
    <div ref={tweetRef} className={styles.customTweet}>
      <Tweet {...props} />
    </div>
  );
}

// import React, { useEffect, useRef } from "react";
// import { Tweet, TweetProps } from "react-tweet";
// import styles from "./TweetCard.module.css";
//
// export function TweetCard(props: TweetProps) {
//   const tweetRef = useRef<HTMLDivElement>(null);
//
//   const setupVideo = (video: HTMLVideoElement) => {
//     video.autoplay = true;
//     video.loop = true;
//     video.muted = true;
//     video.playsInline = true;
//
//     // Force play the video
//     video.play().catch((error) => {
//       console.error("Error attempting to play video:", error);
//     });
//   };
//
//   useEffect(() => {
//     const tweetElement = tweetRef.current;
//     if (tweetElement) {
//       const observer = new MutationObserver((mutations) => {
//         mutations.forEach((mutation) => {
//           if (mutation.type === "childList") {
//             mutation.addedNodes.forEach((node) => {
//               if (node instanceof HTMLElement) {
//                 const videos = node.querySelectorAll("video");
//                 videos.forEach(setupVideo);
//               }
//             });
//           }
//         });
//       });
//
//       observer.observe(tweetElement, { childList: true, subtree: true });
//
//       // Initial setup for any videos already in the DOM
//       const videos = tweetElement.querySelectorAll("video");
//       videos.forEach(setupVideo);
//
//       return () => observer.disconnect();
//     }
//   }, []);
//
//   return (
//     <div ref={tweetRef} className={styles.customTweet}>
//       <Tweet {...props} />
//     </div>
//   );
// }
//
