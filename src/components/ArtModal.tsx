"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Calendar, Camera, Download, Share2 } from "lucide-react";
import { format, parseISO } from "date-fns";

interface ArtItem {
  name: string;
  desc: string;
  imgUrl: string;
  date: string;
  loc: string;
  shotOn: string;
}

interface ArtModalProps {
  item: ArtItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ArtModal({ item, isOpen, onClose }: ArtModalProps) {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const formattedDate = item ? format(parseISO(item.date), "MMM dd, yyyy") : "";

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleDownload = async () => {
    if (!item) return;

    try {
      const response = await fetch(`/arts/${item.imgUrl}.png`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${item.name.replace(/\s+/g, "_")}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const handleShare = async () => {
    if (!item) return;

    const artUrl = `${window.location.origin}/arts/${item.imgUrl}.png`;

    if (navigator.share) {
      try {
        await navigator.share({
          url: artUrl,
        });
      } catch (error) {
        console.error("Share failed:", error);
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(artUrl);
        // You could add a toast notification here
        console.log("Link copied to clipboard");
      } catch (error) {
        console.error("Copy failed:", error);
      }
    }
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  React.useEffect(() => {
    if (isOpen) {
      setImageLoaded(false);
    }
  }, [item, isOpen]);

  if (!item) return null;

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          {/* Backdrop with instant proportional blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute inset-0 bg-background/60 cursor-pointer"
            style={{
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
            onClick={handleBackdropClick}
          />

          {/* Modal Content */}
          <motion.div
            className="relative w-full h-full bg-background overflow-hidden shadow-2xl"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-muted backdrop-blur-sm hover:bg-muted/70 transition-colors duration-200"
            >
              <X className="w-5 h-5 text-foreground" />
            </motion.button>

            {/* Action Buttons - Top Left */}
            {/* <div className="absolute top-4 left-4 z-20 flex flex-row lg:flex-col md:flex-row sm:flex-row gap-2"> */}
            {/*   <motion.button */}
            {/*     initial={{ opacity: 0, scale: 0.8 }} */}
            {/*     animate={{ opacity: 1, scale: 1 }} */}
            {/*     exit={{ opacity: 0, scale: 0.8 }} */}
            {/*     transition={{ duration: 0.3, delay: 0.1 }} */}
            {/*     onClick={handleDownload} */}
            {/*     className="p-2 rounded-full bg-muted backdrop-blur-sm hover:bg-muted/70 transition-colors duration-200" */}
            {/*     title="Download image" */}
            {/*   > */}
            {/*     <Download className="w-5 h-5 text-foreground" /> */}
            {/*   </motion.button> */}
            {/*   <motion.button */}
            {/*     initial={{ opacity: 0, scale: 0.8 }} */}
            {/*     animate={{ opacity: 1, scale: 1 }} */}
            {/*     exit={{ opacity: 0, scale: 0.8 }} */}
            {/*     transition={{ duration: 0.3, delay: 0.15 }} */}
            {/*     onClick={handleShare} */}
            {/*     className="p-2 rounded-full bg-muted backdrop-blur-sm hover:bg-muted/70 transition-colors duration-200" */}
            {/*     title="Share artwork" */}
            {/*   > */}
            {/*     <Share2 className="w-5 h-5 text-foreground" /> */}
            {/*   </motion.button> */}
            {/* </div> */}

            <div className="flex flex-col lg:flex-row h-full">
              {/* Image Section - Takes up most of the space */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="flex-1 relative bg-muted/30 overflow-auto md:overflow-auto lg:overflow-hidden"
              >
                <div className="w-full h-full flex items-center justify-center">
                  <div className="relative w-full h-full max-w-full max-h-full">
                    <Image
                      src={`/arts/${item.imgUrl}.png`}
                      alt={item.name}
                      fill
                      className={`object-contain transition-opacity duration-300 ${
                        imageLoaded ? "opacity-100" : "opacity-0"
                      }`}
                      onLoad={() => setImageLoaded(true)}
                      priority
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 60vw"
                    />
                    {!imageLoaded && (
                      <div className="absolute inset-0 bg-muted/30 animate-pulse rounded-lg" />
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Info Panel - Minimal and clean */}
              <motion.div
                className="w-full md:w-full lg:w-96 bg-background border-t md:border-t-0 md:border-l border-border"
                initial={{ opacity: 0, x: 0 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="p-6 lg:p-8 h-full flex flex-col justify-center space-y-6">
                  {/* Title */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.4, delay: 0.15 }}
                  >
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-light text-foreground leading-tight tracking-tight">
                      {item.name}
                    </h1>
                  </motion.div>
                  {/* Description */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  >
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </motion.div>
                  {/* Metadata */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.4, delay: 0.25 }}
                    className="space-y-4 pt-6 border-t border-border"
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground font-light">
                        {item.loc}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Camera className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground font-light">
                        {item.shotOn}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground font-light">
                        {formattedDate}
                      </span>
                    </div>
                  </motion.div>
                  {/* Action Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    className="pt-6 border-t border-border"
                  >
                    <div className="flex flex-col gap-3">
                      <button
                        onClick={handleDownload}
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium text-sm underline-offset-4 hover:underline"
                        title="Download image"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                      <button
                        onClick={handleShare}
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium text-sm underline-offset-4 hover:underline"
                        title="Share artwork"
                      >
                        <Share2 className="w-4 h-4" />
                        Share
                      </button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
