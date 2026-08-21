"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=75&w=1600&auto=format&fit=crop",
    alt: "Luxury villa exterior at dusk",
  },
  {
    src: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=75&w=1600&auto=format&fit=crop",
    alt: "Spanish-inspired villa with arched colonnades",
  },
  {
    src: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=75&w=1600&auto=format&fit=crop",
    alt: "Modern corner residence at night",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=75&w=1600&auto=format&fit=crop",
    alt: "Penthouse skyline view",
  },
];

const INTERVAL_MS = 7000;

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % heroImages.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-charcoal">
      {/* All slides are mounted at once so images finish loading before their turn comes up */}
      {heroImages.map((img, i) => {
        const isActive = i === index;
        return (
          <motion.div
            key={img.src}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <motion.div
              className="absolute inset-0"
              animate={{ scale: isActive ? 1.1 : 1 }}
              transition={{ duration: INTERVAL_MS / 1000 + 1, ease: "linear" }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
