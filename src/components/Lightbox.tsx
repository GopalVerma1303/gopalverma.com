"use client";

import type { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  /** Identifies the image, so switching images replays the entrance. */
  imageKey?: string;
  label?: string;
  children: ReactNode;
}

/** Full-screen overlay and motion shared by the arts gallery and diary images. */
export default function Lightbox({
  isOpen,
  onClose,
  imageKey,
  label,
  children,
}: LightboxProps) {
  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          key="modal"
          role="dialog"
          aria-modal="true"
          aria-label={label || "Full-screen image"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.25,
            ease: "easeOut",
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm cursor-pointer"
          onClick={onClose}
        >
          <motion.div
            key={imageKey}
            initial={{ scale: 0.9, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 12 }}
            transition={{
              duration: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative w-screen h-screen"
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
