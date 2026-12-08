import { motion, type Variants } from "framer-motion";





import aquamarine from "@/assets/aquamarine.jpeg";
import { gemCategories } from "../storefront/gemstones.js";


const luxeEase = [0.22, 1, 0.36, 1] as const;

const getGemGlowClass = (text: string) => {
  const value = text.toLowerCase();

  if (
    value.includes("blue") ||
    value.includes("sapphire") ||
    value.includes("aquamarine")
  ) {
    return "gem-glow-blue";
  }

  if (
    value.includes("green") ||
    value.includes("emerald") ||
    value.includes("peridot") ||
    value.includes("tourmaline")
  ) {
    return "gem-glow-green";
  }

  if (value.includes("garnet") || value.includes("ruby")) {
    return "gem-glow-red";
  }

  if (value.includes("purple") || value.includes("amethyst")) {
    return "gem-glow-purple";
  }

  if (value.includes("yellow") || value.includes("gold")) {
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
      staggerChildren: 0.06,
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

const GemsSection = () => {
  return (
    <section id="gems" className="py-24 md:py-32 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16"
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <p className="font-accent text-sm tracking-[0.4em] uppercase text-cream/60 mb-4">
            Nature&apos;s Masterpieces
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-cream tracking-wide">
            GEMSTONES
          </h2>

          <motion.div
            className="divider-gold w-24 mx-auto mt-6"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.8, ease: luxeEase }}
            style={{ transformOrigin: "center" }}
          />
        </motion.div>

        <div className="space-y-16">
          {gemCategories.map((category) => (
            <div key={category.category} id={`gems-${category.category.toLowerCase()}`}>
              <motion.h3
                className="font-display text-2xl md:text-3xl text-cream tracking-wide mb-6 text-center"
                variants={sectionVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.08 }}
              >
                {category.category}
              </motion.h3>

              {category.gems.length === 0 ? (
                <p className="font-accent text-sm text-cream/40 italic col-span-full text-center">
                  Coming soon
                </p>
              ) : (
                <motion.div
                  variants={container}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.08 }}
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6"
                >
                  {category.gems.map((gem, index) => (
                    <motion.div
                      key={`${gem.name}-${index}`}
                      variants={item}
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className={`group luxury-card relative overflow-hidden ${getGemGlowClass(
                        `${gem.name} ${gem.desc}`
                      )}`}
                    >
                      <div className="luxury-image-wrap">
                        <img
                          src={gem.src}
                          alt={gem.name}
                          loading="lazy"
                          className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <span className="luxe-light-sweep" />
                      </div>

                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4">
                        <h3 className="font-display text-base md:text-lg text-cream">
                          {gem.name}
                        </h3>
                        <p className="font-accent text-sm text-cream/60">
                          {gem.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GemsSection;