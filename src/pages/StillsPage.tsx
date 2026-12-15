"use client";

import { motion } from "framer-motion";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";

const stills = [
  { url: "/images/models-portfolio-saree.jpg", aspect: "aspect-[4/5]" },
  { url: "/images/models-portfolio-shoots.jpg", aspect: "aspect-[4/5]" },
  { url: "https://images.unsplash.com/photo-1542451313056-b7c8e626645f?q=75&w=800&auto=format&fit=crop", aspect: "aspect-[16/9]" },
  { url: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=75&w=800&auto=format&fit=crop", aspect: "aspect-[4/5]" },
  { url: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=75&w=800&auto=format&fit=crop", aspect: "aspect-[3/2]" },
  { url: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=75&w=800&auto=format&fit=crop", aspect: "aspect-square" },
  { url: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=75&w=800&auto=format&fit=crop", aspect: "aspect-[4/5]" },
  { url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=75&w=800&auto=format&fit=crop", aspect: "aspect-[3/2]" },
  { url: "https://images.unsplash.com/photo-1517457210348-703079e57d4b?q=75&w=800&auto=format&fit=crop", aspect: "aspect-square" },
];

export default function StillsPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[#fbfaf8] text-[#20201e] relative overflow-x-hidden">
      <SEO
        title="Cinematic Stills & Photography Archive | Viyana Productions"
        description="Browse through high-resolution editorial photography, cinematography stills, and visual production frames captured by Viyana Productions."
        keywords="cinematic stills, photography archive, production stills, editorial photos, viyana productions stills"
        ogTitle="Cinematic Stills & Photography Archive | Viyana Productions"
        ogType="website"
        ogDescription="Browse through high-resolution editorial photography, cinematography stills, and visual production frames captured by Viyana Productions."
        ogUrl="https://viyana.productions/stills"
        ogSiteName="Viyana Productions"
        ogImage="https://viyana.productions/logo-black.png"
        twitterSite="https://twitter.com/"
        twitterTitle="Cinematic Stills & Photography Archive | Viyana Productions"
        twitterDescription="Browse through high-resolution editorial photography, cinematography stills, and visual production frames captured by Viyana Productions."
        author="Akshay"
        canonical="https://viyana.productions/stills"
        robots="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        publisher="Viyana Productions"
        ogLocale="en_US"
      />

      <Navbar />

      <section className="pt-20 sm:pt-24 md:pt-28 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-12">
        <div className="container mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="page-title mb-6 sm:mb-10"
          >
            Stills <em>Archive.</em>
          </motion.h1>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 sm:gap-6 lg:gap-12 space-y-4 sm:space-y-6 lg:space-y-12">
            {stills.map((still, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6 }}
                className={`relative w-full ${still.aspect} overflow-hidden group cursor-pointer`}
                onClick={() => setLightboxIndex(idx)}
                data-cursor="view"
              >
                <img
                  src={still.url}
                  alt={`Viyana Still ${idx + 1}`}
                  loading={idx < 3 ? "eager" : "lazy"}
                  decoding="async"
                  className="object-cover w-full h-full absolute inset-0 transition-transform duration-1000 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 text-white backdrop-blur flex items-center justify-center p-4 sm:p-6 lg:p-12"
          >
            <button
              type="button"
              className="absolute top-4 sm:top-6 left-4 sm:left-6 z-[210] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white text-white hover:text-black border border-white/25 text-xs font-mono uppercase tracking-widest font-semibold transition-all cursor-pointer"
              onClick={() => setLightboxIndex(null)}
            >
              <span>← Back</span>
            </button>
            <button
              type="button"
              className="absolute top-4 sm:top-6 right-4 sm:right-6 z-[210] px-3.5 py-2 rounded-full bg-white/15 hover:bg-white text-white hover:text-black border border-white/25 text-xs font-mono uppercase tracking-widest font-semibold transition-all cursor-pointer"
              onClick={() => setLightboxIndex(null)}
            >
              CLOSE
            </button>
            <button
              type="button"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-[210] px-3 py-2 rounded-full bg-black/70 border border-white/20 text-xs uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              onClick={() => setLightboxIndex((prev) => prev! > 0 ? prev! - 1 : stills.length - 1)}
            >
              PREV
            </button>
            <button
              type="button"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-[210] px-3 py-2 rounded-full bg-black/70 border border-white/20 text-xs uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              onClick={() => setLightboxIndex((prev) => prev! < stills.length - 1 ? prev! + 1 : 0)}
            >
              NEXT
            </button>

            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={stills[lightboxIndex].url}
                alt="Lightbox Image"
                loading="lazy"
                decoding="async"
                className="max-h-[80vh] max-w-full object-contain rounded-xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
}
