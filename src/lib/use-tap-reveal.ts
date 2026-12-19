import * as React from "react";

/**
 * Touch counterpart of CSS `:hover`: active after a tap on the element, until
 * a tap lands outside it. Devices with real hover are left to CSS.
 *
 * Touches that turn into a scroll are ignored: they fire neither `click` nor
 * `pointerup`, and never get a `mouseleave` that could clear the state.
 */
export function useTapReveal<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);
  const [isActive, setIsActive] = React.useState(false);

  React.useEffect(() => {
    if (!isActive) return;

    const handlePointerUp = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setIsActive(false);
    };

    document.addEventListener("pointerup", handlePointerUp, true);
    return () =>
      document.removeEventListener("pointerup", handlePointerUp, true);
  }, [isActive]);

  const onClick = () => {
    if (!window.matchMedia("(hover: hover)").matches) setIsActive(true);
  };

  return { ref, isActive, onClick };
}
