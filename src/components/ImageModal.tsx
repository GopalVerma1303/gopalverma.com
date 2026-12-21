"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "@/components/SmartImage";
import { motion, AnimatePresence } from "framer-motion";

interface ArtItem {
  name: string;
  desc: string;
  imgUrl: string;
  date: string;
  loc: string;
  shotOn: string;
}

interface ImageModalProps {
  item: ArtItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ImageModal({ item, isOpen, onClose }: ImageModalProps) {
  const [highResLoaded, setHighResLoaded] = useState(false);

  useEffect(() => {
    setHighResLoaded(false);
  }, [item?.imgUrl]);

  const handleClick = useCallback(() => {
    onClose();
  }, [onClose]);

  return (
    <AnimatePresence mode="wait">
      {isOpen && item && (
        <motion.div
          key="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.25,
            ease: "easeOut",
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm cursor-pointer"
          onClick={handleClick}
        >
          <motion.div
            key={item.imgUrl}
            initial={{ scale: 0.9, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 12 }}
            transition={{
              duration: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative w-screen h-screen"
          >
            {/* Instant layer: uses the exact same responsive sizes as ArtCard so it renders in 0ms from browser memory cache */}
            <Image
              src={`/arts/${item.imgUrl}.png`}
              alt={item.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-contain"
              priority
            />
            {/* High-res full-viewport layer: smoothly fades in on top once decoded */}
            <Image
              src={`/arts/${item.imgUrl}.png`}
              alt={item.name}
              fill
              sizes="100vw"
              className={`object-contain transition-opacity duration-300 ease-out ${
                highResLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setHighResLoaded(true)}
              priority
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
