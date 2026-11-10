"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const diaryScrollPositions = new Map<string, number>();

const isDiaryListPage = (path: string | null) =>
  path === "/diary/blogs" ||
  path === "/diary/notes" ||
  path === "/diary/research";

const isDiaryDetailPage = (path: string | null) =>
  Boolean(
    path &&
      (path.startsWith("/diary/blogs/") ||
        path.startsWith("/diary/notes/") ||
        path.startsWith("/diary/research/")),
  );

const isDiaryPage = (path: string | null) =>
  isDiaryListPage(path) || isDiaryDetailPage(path);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function DynamicWidth({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const clickedLinkRef = useRef(false);
  const lastCommittedPathRef = useRef<string | null>(null);
  const lastNavDecisionRef = useRef<{
    pathname: string | null;
    shouldRestore: boolean;
  }>({
    pathname: null,
    shouldRestore: false,
  });
  const activePathnameRef = useRef<string | null>(pathname);
  const isRestoringRef = useRef(false);
  const isWideWidthPage = pathname === "/projects" || pathname === "/arts";

  if (lastCommittedPathRef.current !== pathname) {
    isRestoringRef.current = true;
  }

  const shouldRestoreOnRender =
    lastCommittedPathRef.current !== pathname
      ? lastCommittedPathRef.current !== null &&
        !clickedLinkRef.current &&
        isDiaryPage(pathname)
      : lastNavDecisionRef.current.shouldRestore;

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const handleScroll = () => {
      if (isRestoringRef.current) return;
      const currentPath = window.location.pathname;
      if (
        isDiaryPage(currentPath) &&
        activePathnameRef.current === currentPath
      ) {
        diaryScrollPositions.set(currentPath, window.scrollY);
      }
    };

    const handleClickCapture = (e: MouseEvent) => {
      const currentPath = window.location.pathname;
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      const href = anchor?.getAttribute("href");
      if (href && !href.startsWith("#") && !anchor?.target) {
        try {
          const targetUrl = new URL(href, window.location.origin);
          if (
            targetUrl.origin === window.location.origin &&
            targetUrl.pathname === currentPath &&
            !targetUrl.hash
          ) {
            if (isDiaryPage(currentPath)) {
              diaryScrollPositions.set(currentPath, 0);
            }
            window.scrollTo(0, 0);
            return;
          }
        } catch {
          // Ignore invalid URLs
        }

        if (
          isDiaryPage(currentPath) &&
          activePathnameRef.current === currentPath
        ) {
          diaryScrollPositions.set(currentPath, window.scrollY);
        }
        clickedLinkRef.current = true;
        isRestoringRef.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("click", handleClickCapture, true);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("click", handleClickCapture, true);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (lastCommittedPathRef.current !== pathname) {
      const isInitialMount = lastCommittedPathRef.current === null;
      const shouldRestore =
        !isInitialMount && !clickedLinkRef.current && isDiaryPage(pathname);

      lastNavDecisionRef.current = {
        pathname,
        shouldRestore,
      };
      lastCommittedPathRef.current = pathname;
      clickedLinkRef.current = false;
    }

    const shouldRestore = lastNavDecisionRef.current.shouldRestore;
    activePathnameRef.current = pathname;
    isRestoringRef.current = true;

    if (shouldRestore) {
      const savedY = diaryScrollPositions.get(pathname) ?? 0;

      window.scrollTo(0, savedY);
      const rafId = requestAnimationFrame(() => {
        window.scrollTo(0, savedY);
      });
      const timer1 = window.setTimeout(() => {
        window.scrollTo(0, savedY);
      }, 50);
      const timer2 = window.setTimeout(() => {
        window.scrollTo(0, savedY);
        isRestoringRef.current = false;
      }, 150);

      return () => {
        cancelAnimationFrame(rafId);
        window.clearTimeout(timer1);
        window.clearTimeout(timer2);
      };
    } else {
      if (isDiaryPage(pathname)) {
        diaryScrollPositions.set(pathname, 0);
      }
      window.scrollTo(0, 0);
      const timerId = window.setTimeout(() => {
        isRestoringRef.current = false;
      }, 100);

      return () => {
        window.clearTimeout(timerId);
      };
    }
  }, [pathname]);

  return (
    <div
      className={cn(
        "mx-auto",
        isWideWidthPage ? "max-w-5xl" : "max-w-2xl",
        shouldRestoreOnRender && "no-slide-enter",
      )}
    >
      {children}
    </div>
  );
}
