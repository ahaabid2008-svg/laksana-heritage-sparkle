import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import greenRing from "@/assets/green-ring.jpeg";


import aquamarineRing from "@/assets/aquamarine-ring.jpeg";
import garnetRing from "@/assets/garnet-ring.jpeg";
import aquamarineTrilogyRing from "@/assets/aquamarine-trilogy-ring.jpeg";
import sapphireStarburstRing from "@/assets/sapphire-starburst-ring.jpeg";

import whiteSapphireRing from "@/assets/white-sapphire-ring.jpeg";
import tourmalineRing from "@/assets/tourmaline-ring.jpeg";
import pinkSapphireRingJewel from "@/assets/pink-sapphire-ring.jpeg";
import tourmalineSignetRing from "@/assets/tourmaline-signet-ring.jpeg";



// new upload 2026/04/23





import emeraldWithDiamondRing from "@/assets/emerald-with-diamond-ring.jpeg";
import { jewelleryByMetal } from "../storefront/jewellery.js";


const luxeEase = [0.22, 1, 0.36, 1] as const;

const getGemGlowClass = (text: string) => {
  const value = text.toLowerCase();

  if (
    value.includes("blue") ||
    value.includes("sapphire") ||
    value.includes("aquamarine") ||
    value.includes("tanzanite")
  ) {
    return "gem-glow-blue";
  }

  if (
    value.includes("green") ||
    value.includes("emerald") ||
    value.includes("peridot") ||
    value.includes("tourmaline") ||
    value.includes("tsavorite")
  ) {
    return "gem-glow-green";
  }

  if (
    value.includes("ruby") ||
    value.includes("garnet") ||
    value.includes("spinel") ||
    value.includes("rhodolite")
  ) {
    return "gem-glow-red";
  }

  if (
    value.includes("amethyst") ||
    value.includes("kunzite") ||
    value.includes("purple")
  ) {
    return "gem-glow-purple";
  }

  if (
    value.includes("yellow") ||
    value.includes("gold") ||
    value.includes("citrine")
  ) {
    return "gem-glow-gold";
  }

  return "gem-glow-neutral";
};

const sectionVariant: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: luxeEase,
    },
  },
};

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: luxeEase,
    },
  },
};

const SwipeableImage = ({ images, alt }: { images: string[]; alt: string }) => {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;

    const diff = touchStart - e.changedTouches[0].clientX;

    if (Math.abs(diff) > 50) {
      setCurrent((prev) =>
        diff > 0
          ? Math.min(prev + 1, images.length - 1)
          : Math.max(prev - 1, 0)
      );
    }

    setTouchStart(null);
  };

  return (
    <div
      className="luxury-image-wrap"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <img
        src={images[current]}
        alt={`${alt} - view ${current + 1}`}
        loading="lazy"
        className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span className="luxe-light-sweep" />

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === current ? "bg-black" : "bg-black/30"
            }`}
            aria-label={`Show ${alt} image ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

const JewellerySection = () => {
  return (
    <section id="jewellery" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-12 md:mb-16"
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <h2 className="font-display text-3xl md:text-5xl text-gray-900 tracking-wide">
            Fine Jewellery
          </h2>

          <motion.div
            className="divider-gold w-24 mx-auto mt-4 md:mt-6"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.8, ease: luxeEase }}
            style={{ transformOrigin: "center" }}
          />
        </motion.div>

        <div className="space-y-16 md:space-y-20">
          {jewelleryByMetal.map((metalGroup) => (
            <div key={metalGroup.metal} id={metalGroup.id}>
              <motion.h3
                className="font-display text-2xl md:text-4xl text-gray-900 tracking-wide mb-8 md:mb-10 text-center"
                variants={sectionVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.08 }}
              >
                {metalGroup.metal}
              </motion.h3>

              <div className="space-y-12 md:space-y-16">
                {metalGroup.categories.map((category) => (
                  <div
                    key={category.category}
                    id={`${metalGroup.id}-${category.category.toLowerCase()}`}
                  >
                    <motion.h4
                      className="font-display text-xl md:text-3xl text-gray-900 tracking-wide mb-5 md:mb-6 text-center"
                      variants={sectionVariant}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.08 }}
                    >
                      {category.category}
                    </motion.h4>

                    {category.pieces.length > 0 ? (
  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
    {category.pieces.map((piece, index) => (
      <motion.div
        key={`${piece.name}-${index}`}
        initial={{ opacity: 1, y: 0, scale: 1 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className={`group luxury-card relative overflow-hidden bg-white rounded-sm shadow-sm border border-gray-100 ${getGemGlowClass(
          `${piece.name} ${piece.desc}`
        )}`}
      >
        {Array.isArray(piece.src) ? (
          <SwipeableImage images={piece.src} alt={piece.name} />
        ) : (
          <div className="luxury-image-wrap">
            <img
              src={piece.src}
              alt={piece.name}
              loading="lazy"
              className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <span className="luxe-light-sweep" />
          </div>
        )}

        <div className="p-3 md:p-5 border-t border-gray-100">
          <h3 className="font-display text-sm md:text-lg leading-snug text-gray-900 mb-1 md:mb-2">
            {piece.name}
          </h3>

          {piece.desc.startsWith("CUSTOM MADE") ? (
            <>
              <p className="font-accent text-[10px] md:text-sm text-gray-500 tracking-wide font-semibold">
                CUSTOM MADE
              </p>
              <p className="font-accent text-[10px] md:text-sm text-gray-500 tracking-wide leading-snug">
                {piece.desc.replace("CUSTOM MADE · ", "")}
              </p>
            </>
          ) : (
            <p className="font-accent text-[10px] md:text-sm text-gray-500 tracking-wide leading-snug">
              {piece.desc}
            </p>
          )}
        </div>
      </motion.div>
    ))}
  </div>
) : (
  <p className="text-center font-accent text-sm text-gray-400 tracking-wide py-8">
    Coming Soon
  </p>
)}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JewellerySection;
