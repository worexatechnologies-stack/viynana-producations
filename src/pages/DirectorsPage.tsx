"use client";

import { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VideoModal from "@/components/VideoModal";
import { directors, Director } from "@/data/directors";
import {
  Play,
  ArrowUpRight,
  MessageSquare,
  X,
  ChevronLeft,
  ChevronRight,
  Pause,
} from "lucide-react";

// Monochromatic luxury palette for all directors
const monochromeTheme = {
  color: "#111827",
  glow: "rgba(202, 138, 4, 0.15)",
  badgeBg: "bg-white",
  badgeBorder: "border-[#e7e6e2]",
  badgeText: "text-[#111827]",
  borderHover: "hover:border-[#111827]",
  glowHover: "group-hover:shadow-xl",
  bgTint: "from-amber-500/5 via-transparent to-transparent",
  shimmer: "group-hover:via-[#ca8a04]",
  pillColor: "bg-[#ca8a04]",
};

const directorThemes: Record<string, typeof monochromeTheme> = {
  "preethish": monochromeTheme,
  "elena-rostova": monochromeTheme,
};

const defaultTheme = monochromeTheme;

export default function DirectorsPage() {
  const [viewMode] = useState<"marquee" | "grid" | "list">(
    directors.length > 3 ? "marquee" : "grid"
  );
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const [selectedDirectorForDrawer, setSelectedDirectorForDrawer] = useState<Director | null>(null);
  const [videoModal, setVideoModal] = useState<{ isOpen: boolean; director: Director | null }>({
    isOpen: false,
    director: null,
  });

  const scrollTrackRef = useRef<HTMLDivElement>(null);

  const filteredDirectors = directors;

  // Duplicated list for infinite seamless horizontal loop
  const duplicatedDirectors = useMemo(() => {
    return [...filteredDirectors, ...filteredDirectors, ...filteredDirectors];
  }, [filteredDirectors]);

  const openVideo = (director: Director) => {
    setVideoModal({ isOpen: true, director });
  };


  const handleManualScroll = (direction: "left" | "right") => {
    if (scrollTrackRef.current) {
      const shift = direction === "left" ? -440 : 440;
      scrollTrackRef.current.scrollBy({ left: shift, behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-[#fbfaf8] text-[#20201e] selection:bg-[#111827] selection:text-white relative overflow-x-hidden">
      <SEO
        title="Director Showreel | Viyana Productions Film & Commercial Reel"
        description="Explore the director showreel at Viyana Productions to discover creative vision, cinematic storytelling, visual direction, and filmmaking across diverse projects."
        keywords="director showreel, best advertising directors, ad film directors in bangalore, directors for brand films, film directors in bangalore, hire a commercial film director in india"
        ogTitle="Director Showreel | Viyana Productions Cinematic Vision by Viyana Productions"
        ogType="website"
        ogDescription="Discover the creative vision behind Viyana Productions through our Director Showreel. Explore cinematic storytelling, visual direction, and filmmaking across diverse projects."
        ogUrl="https://viyana.productions/directors"
        ogSiteName="Viyana Productions"
        ogImage="https://viyana.productions/logo-black.png"
        twitterSite="https://twitter.com/"
        twitterTitle="Director Showreel | Viyana Productions Showcase of Film and Commercials"
        twitterDescription="Watch the director showreel from Viyana Productions to experience our unique storytelling and visual style, featuring captivating films and innovative filmmaking techniques that inspire audiences."
        author="Akshay"
        canonical="https://viyana.productions/directors"
        robots="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        publisher="Viyana Productions"
        ogLocale="en_US"
      />

      <Navbar />

      {/* Video Modal */}
      <VideoModal
        isOpen={videoModal.isOpen}
        onClose={() => setVideoModal({ isOpen: false, director: null })}
        videoSrc={videoModal.director?.reelSrc || "/showreel-video-4k-h264.mp4"}
        title={videoModal.director ? `${videoModal.director.name} // Director Reel` : "Director Reel"}
        category={videoModal.director?.specialization || "DIRECTOR REEL"}
      />

      {/* 1. HERO SECTION */}
      <section className="pt-20 sm:pt-24 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-12 bg-[#fbfaf8] border-b border-[#e7e6e2] relative overflow-hidden">
        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Status Pill */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] sm:text-xs font-mono uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#55534e] mb-3 sm:mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ca8a04]" />
              <span className="font-semibold text-[#111827]">DIRECTING ROSTER // VIYANA PRODUCTIONS</span>
              <span className="text-[#9ca3af] hidden sm:inline">•</span>
              <span className="text-[#55534e] font-mono">BANGALORE &amp; GLOBAL</span>
            </div>

            {/* Monumental Headline */}
            <h1 className="page-title sm:whitespace-nowrap !text-[clamp(1.65rem,4.1vw,3.75rem)] mb-3 sm:mb-4">
              Stories Shaped <em>by Distinctive Vision.</em>
            </h1>

            {/* Subtitle & Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-end pt-1">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-sm sm:text-lg text-[#4b5563] font-normal leading-relaxed max-w-2xl">
                  A curated roster of directors bringing unique creative perspectives, visual language, and storytelling techniques to every production.
                </p>
                <a
                  href="#director-roster"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#111827] hover:text-[#ca8a04] transition-colors font-semibold"
                >
                  <span>BROWSE THE ROSTER</span>
                  <span>→</span>
                </a>
              </div>

              <div className="lg:col-span-4 flex items-center justify-between sm:justify-start lg:justify-end gap-3 sm:gap-6 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#55534e]">
                <div>
                  <span className="text-2xl font-serif text-[#111827] block leading-none">{directors.length.toString().padStart(2, "0")}</span>
                  <span className="text-[10px] mt-1 block">Roster Director</span>
                </div>
                <div className="h-8 w-[1px] bg-[#d6d4ce]" />
                <div>
                  <span className="text-2xl font-serif text-[#111827] block leading-none">01</span>
                  <span className="text-[10px] mt-1 block">Lead Discipline</span>
                </div>
                <div className="h-8 w-[1px] bg-[#d6d4ce]" />
                <div>
                  <span className="text-2xl font-serif text-[#111827] block leading-none">2026</span>
                  <span className="text-[10px] mt-1 block">Inquiries Open</span>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* 2. DIRECTORS ROSTER SECTION */}
      <section id="director-roster" className="scroll-mt-16 py-8 sm:py-10 bg-white overflow-hidden relative">
        {viewMode === "marquee" && filteredDirectors.length > 3 ? (
          /* HORIZONTAL CONTINUOUS MOTION TRACK (Only when > 3 directors) */
          <div className="w-full relative space-y-4">
            <div className="container mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 flex items-center justify-between text-xs font-mono uppercase text-[#55534e]">
              <span className="tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ca8a04]" />
                <span className="font-semibold text-[#111827]">ROSTER SHOWCASE // AUTOMATIC CINEMA TRACK</span>
              </span>
              <span className="text-[10px] text-[#6b7280]">FEATURED DIRECTORIAL SHOWCASE</span>
            </div>

            <div
              ref={scrollTrackRef}
              className="w-full overflow-x-hidden py-4"
            >
              <div className={`directors-track-auto flex gap-8 sm:gap-10 md:gap-12 px-6 sm:px-10 ${isMarqueePaused ? "directors-track-paused" : ""}`}>
                {duplicatedDirectors.map((director, idx) => {
                  const theme = directorThemes[director.id] || defaultTheme;
                  return (
                    <Link
                      key={`${director.id}-${idx}`}
                      to={`/directors/${director.id}`}
                      className={`w-[220px] sm:w-[250px] md:w-[270px] shrink-0 rounded-2xl overflow-hidden border border-[#e7e6e2] bg-[#fbfaf8] ${theme.borderHover} ${theme.glowHover} transition-all duration-300 flex flex-col justify-between shadow-sm group relative cursor-pointer`}
                    >
                      {/* Top Shimmer Line in Director's Color */}
                      <div className={`absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/20 to-transparent ${theme.shimmer} transition-all duration-500 z-20`} />

                      {/* Ambient Internal Color Glow */}
                      <div className={`absolute -top-14 -right-14 w-32 h-32 bg-gradient-to-br ${theme.bgTint} blur-xl rounded-full pointer-events-none transition-all duration-500 group-hover:scale-150`} />

                      {/* Visual Portrait Card (Rich Color) */}
                      <div className="relative aspect-[4/5] overflow-hidden bg-black">
                        <img
                          src={director.image}
                          alt={director.name}
                          loading="lazy"
                          decoding="async"
                          className="object-cover w-full h-full absolute inset-0 object-top filter saturate-[1.25] contrast-[1.08] brightness-[0.98] group-hover:scale-105 group-hover:saturate-[1.35] transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />

                        {/* Film Format Badge & Colored Indicator */}
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between text-[9px] font-mono uppercase tracking-wider z-10">
                          <span className="px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white/90 font-medium">
                            {director.filmFormat.split("//")[0].trim()}
                          </span>
                          <span className={`w-2 h-2 rounded-full ${theme.pillColor} animate-pulse shadow-[0_0_8px_currentColor]`} />
                        </div>

                        {/* View Profile Overlay on Hover */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 bg-black/35 backdrop-blur-[2px]">
                          <div className="px-4 py-2 rounded-full bg-white text-black font-mono text-[11px] uppercase tracking-wider font-bold shadow-2xl flex items-center gap-1.5 hover:scale-105 transition-transform">
                            <span>View Profile</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </div>
                        </div>

                        {/* Director Title on Image */}
                        <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-white/90 font-semibold block mb-0.5 drop-shadow">
                            {director.category}
                          </span>
                          <h3 className="text-lg sm:text-xl font-serif uppercase tracking-tight text-white leading-none drop-shadow-md">
                            {director.name}
                          </h3>
                        </div>
                      </div>

                      {/* Compact Card Body */}
                      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between relative z-10 bg-white">
                        <p className="text-[11px] font-mono text-[#374151] uppercase tracking-wide line-clamp-1">
                          {director.specialization}
                        </p>

                        <div className="pt-2.5 border-t border-[#e7e6e2]">
                          <div className="w-full py-1.5 px-2 rounded-full bg-[#111827] hover:bg-neutral-800 text-white font-mono text-[10px] uppercase tracking-wider font-semibold transition-all duration-300 inline-flex items-center justify-center gap-1 shadow-sm">
                            <span>Profile</span>
                            <ArrowUpRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </div>
                        </div>
                      </div>

                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        ) : viewMode === "grid" || viewMode === "marquee" ? (
          /* SINGLE LISTING CARD (when <= 3 directors) OR STATIC GRID (when > 3 directors) */
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
            {filteredDirectors.length <= 3 ? (
              /* SINGLE LISTING SHOWCASE CARD */
              <div className="max-w-6xl mx-auto space-y-8">
                {filteredDirectors.map((director) => {
                  const theme = directorThemes[director.id] || defaultTheme;
                  return (
                    <motion.div
                      key={director.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="relative rounded-3xl overflow-hidden border border-[#e7e6e2] bg-[#fbfaf8] p-5 sm:p-7 shadow-lg space-y-6"
                    >
                      {/* Top Gradient Shimmer */}
                      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent ${theme.shimmer}`} />

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                        {/* Portrait Image Column */}
                        <div className="lg:col-span-5 relative aspect-[4/5] rounded-2xl overflow-hidden bg-black border border-white/10 group">
                          <img
                            src={director.image}
                            alt={director.name}
                            loading="lazy"
                            decoding="async"
                            className="object-cover w-full h-full absolute inset-0 object-top filter saturate-[1.25] contrast-[1.08] group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono uppercase tracking-wider z-10">
                            <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white font-medium">
                              {director.filmFormat.split("//")[0].trim()}
                            </span>
                            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center gap-1.5 font-semibold">
                              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                              Available
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => openVideo(director)}
                            className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 cursor-pointer"
                          >
                            <div className="px-5 py-3 rounded-full bg-white text-black font-mono text-xs uppercase tracking-wider font-bold shadow-2xl flex items-center gap-2 hover:scale-105 transition-transform">
                              <Play className="w-4 h-4 fill-black" />
                              <span>Watch Reel</span>
                            </div>
                          </button>
                        </div>

                        {/* Details Column */}
                        <div className="lg:col-span-7 space-y-4">
                          <div>
                            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#55534e] mb-2">
                              <span className="w-2 h-2 rounded-full bg-[#ca8a04]" />
                              <span>{director.category} DIRECTORIAL ROSTER</span>
                            </div>
                            <h2 className="section-title">
                              {director.name}
                            </h2>
                            <p className="text-sm sm:text-base font-mono text-[#ca8a04] font-semibold uppercase tracking-wide mt-2">
                              {director.specialization}
                            </p>
                          </div>

                          <blockquote className="text-base sm:text-lg font-serif italic text-[#374151] border-l-2 border-[#ca8a04] pl-4 py-1 leading-relaxed">
                            &ldquo;{director.quote}&rdquo;
                          </blockquote>

                          <p className="text-sm text-[#4b5563] font-normal leading-relaxed">
                            {director.bio}
                          </p>

                          <div className="space-y-3 pt-2 border-t border-[#e7e6e2]">
                            <span className="text-xs font-mono uppercase tracking-widest text-[#55534e] block">NOTABLE CLIENTS &amp; STYLES</span>
                            <div className="flex flex-wrap gap-2">
                              {director.clients.map((client) => (
                                <span key={client} className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white text-[#374151] border border-[#e7e6e2]">
                                  {client}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-2">
                            <Link
                              to={`/directors/${director.id}`}
                              className="px-6 py-3.5 rounded-full bg-[#111827] text-white hover:bg-neutral-800 font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-lg inline-flex items-center gap-2 hover:scale-105"
                            >
                              <span>View Full Profile</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => openVideo(director)}
                              className="px-6 py-3.5 rounded-full border border-[#d6d4ce] bg-white hover:border-[#111827] text-[#111827] font-mono text-xs uppercase tracking-wider font-semibold transition-all inline-flex items-center gap-2 cursor-pointer"
                            >
                              <Play className="w-4 h-4" />
                              <span>Watch Reel</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              /* MULTI-DIRECTOR GRID VIEW */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
                {filteredDirectors.map((director, idx) => {
                  const theme = directorThemes[director.id] || defaultTheme;
                  return (
                    <motion.div
                      key={director.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      className="h-full"
                    >
                      <Link
                        to={`/directors/${director.id}`}
                        className={`group rounded-3xl overflow-hidden border border-[#e7e6e2] bg-[#fbfaf8] ${theme.borderHover} ${theme.glowHover} transition-all duration-500 flex flex-col justify-between shadow-sm cursor-pointer h-full relative`}
                      >
                        {/* Top Shimmer Line */}
                        <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent ${theme.shimmer} transition-all duration-500 z-20`} />

                        {/* Ambient Internal Glow */}
                        <div className={`absolute -top-16 -right-16 w-40 h-40 bg-gradient-to-br ${theme.bgTint} blur-2xl rounded-full pointer-events-none transition-all duration-500 group-hover:scale-150`} />

                        <div className="relative aspect-[4/5] overflow-hidden bg-black">
                          <img
                            src={director.image}
                            alt={director.name}
                            loading="lazy"
                            decoding="async"
                            className="object-cover w-full h-full absolute inset-0 object-top filter saturate-[1.25] contrast-[1.08] brightness-[0.98] group-hover:scale-105 group-hover:saturate-[1.35] transition-all duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />

                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider z-10">
                            <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white/90 font-medium">
                              {director.filmFormat.split("//")[0]}
                            </span>
                            <span className={`px-3 py-1 rounded-full ${theme.badgeBg} backdrop-blur-md border ${theme.badgeBorder} ${theme.badgeText} flex items-center gap-1.5 font-semibold`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${theme.pillColor} animate-pulse`} />
                              Available
                            </span>
                          </div>

                          {/* View Profile Overlay on Hover */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 bg-black/35 backdrop-blur-[2px]">
                            <div className="px-5 py-2.5 rounded-full bg-white text-black font-mono text-xs uppercase tracking-wider font-bold shadow-2xl flex items-center gap-1.5 hover:scale-105 transition-transform">
                              <span>View Profile</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </div>
                          </div>

                          <div className="absolute bottom-5 left-5 right-5 z-10">
                            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/90 font-semibold block mb-1 drop-shadow">
                              {director.category}
                            </span>
                            <h3 className="text-3xl font-display font-bold uppercase tracking-tight text-white leading-none drop-shadow-md">
                              {director.name}
                            </h3>
                          </div>
                        </div>

                        <div className="p-6 space-y-4 flex-1 flex flex-col justify-between relative z-10 bg-white">
                          <div className="space-y-3">
                            <p className="text-xs font-mono text-[#111827] uppercase tracking-wide font-semibold">
                              {director.specialization}
                            </p>
                            <p className="text-xs text-[#4b5563] font-normal leading-relaxed line-clamp-2">
                              {director.bio}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-[#e7e6e2] space-y-3">
                            <div className="flex flex-wrap gap-1.5">
                              {director.clients.slice(0, 3).map((client) => (
                                <span
                                  key={client}
                                  className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#fbfaf8] text-[#374151] border border-[#e7e6e2]"
                                >
                                  {client}
                                </span>
                              ))}
                            </div>

                            <div className="pt-2">
                              <div className="w-full py-2.5 px-3 rounded-full bg-[#111827] hover:bg-neutral-800 text-white font-mono text-[11px] uppercase tracking-wider font-semibold transition-all duration-300 inline-flex items-center justify-center gap-1.5 shadow-sm">
                                <span>View Director Profile</span>
                                <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                              </div>
                            </div>
                          </div>

                        </div>

                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* LIST / EDITORIAL INDEX VIEW */
          <div className="container mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
            <div className="border-t border-white/10 divide-y divide-white/10">
              {filteredDirectors.map((director, idx) => {
                const theme = directorThemes[director.id] || defaultTheme;
                return (
                  <Link
                    key={director.id}
                    to={`/directors/${director.id}`}
                    className="py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-center group hover:bg-white/[0.04] px-4 -mx-4 rounded-2xl transition-all cursor-pointer relative"
                  >
                    <div className="md:col-span-1 text-xs font-mono font-semibold flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${theme.pillColor} shadow-[0_0_8px_currentColor]`} />
                      <span className={theme.badgeText}>0{idx + 1}</span>
                    </div>

                    <div className="md:col-span-4 space-y-1">
                      <h3 className="text-2xl sm:text-3xl font-display font-bold uppercase tracking-tight text-white group-hover:text-brand-light transition-colors">
                        {director.name}
                      </h3>
                      <span className={`text-xs font-mono ${theme.badgeText} block`}>
                        {director.specialization}
                      </span>
                    </div>

                    <div className="md:col-span-3 text-xs font-mono text-brand-grey space-y-1">
                      <span className="uppercase tracking-widest text-[10px] text-white/40 block">CLIENTS</span>
                      <span>{director.clients.slice(0, 3).join(" • ")}</span>
                    </div>

                    <div className="md:col-span-2 text-xs font-mono text-brand-grey">
                      <span className="uppercase tracking-widest text-[10px] text-white/40 block">CAMERA</span>
                      <span className="line-clamp-1">{director.filmFormat}</span>
                    </div>

                    <div className="md:col-span-2 flex items-center justify-end">
                      <span className="px-4 py-2.5 rounded-full bg-white/10 group-hover:bg-white group-hover:text-black text-white font-mono text-xs uppercase tracking-wider transition-all inline-flex items-center gap-1.5 shadow-sm">
                        <span>View Profile</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* 4. DIRECTOR DETAIL SLIDE-OVER DRAWER */}
      <AnimatePresence>
        {selectedDirectorForDrawer && (
          <div className="fixed inset-0 z-[200] flex justify-end" role="dialog" aria-modal="true">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDirectorForDrawer(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            />

            {/* Drawer Content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative w-full max-w-2xl bg-brand-dark border-l border-white/15 h-full overflow-y-auto p-6 sm:p-10 z-10 space-y-8 text-brand-light shadow-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-white/80">
                  DIRECTOR DOSSIER // {selectedDirectorForDrawer.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedDirectorForDrawer(null)}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Portrait & Core Meta */}
              <div className="space-y-4">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 bg-black">
                  <img
                    src={selectedDirectorForDrawer.image}
                    alt={selectedDirectorForDrawer.name}
                    loading="lazy"
                    decoding="async"
                    className="object-cover w-full h-full absolute inset-0 object-top filter saturate-[1.2] contrast-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <button
                    type="button"
                    onClick={() => {
                      openVideo(selectedDirectorForDrawer);
                    }}
                    className="absolute inset-0 flex items-center justify-center cursor-pointer group/play"
                  >
                    <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-2xl group-hover/play:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-black translate-x-0.5" />
                    </div>
                  </button>
                </div>

                <div>
                  <h2 className="text-3xl sm:text-4xl font-syne font-bold uppercase tracking-tight text-white">
                    {selectedDirectorForDrawer.name}
                  </h2>
                  <p className="text-xs font-mono text-white/70 uppercase tracking-wide mt-1">
                    {selectedDirectorForDrawer.specialization}
                  </p>
                </div>

                <blockquote className="text-base font-serif italic text-white/90 border-l-2 border-white/40 pl-4 py-1">
                  &ldquo;{selectedDirectorForDrawer.quote}&rdquo;
                </blockquote>

                <p className="text-sm text-brand-grey font-light leading-relaxed">
                  {selectedDirectorForDrawer.bio}
                </p>
              </div>

              {/* Technical Specifications */}
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-white/50 block">
                  TECHNICAL SPECS &amp; PIPELINE
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-white/40 block text-[10px]">CAMERA PACKAGE</span>
                    <span className="text-white mt-0.5 block">{selectedDirectorForDrawer.cameraPackage}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[10px]">LENS OPTICS</span>
                    <span className="text-white mt-0.5 block">{selectedDirectorForDrawer.lensChoice}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[10px]">COLOR PIPELINE</span>
                    <span className="text-white mt-0.5 block">{selectedDirectorForDrawer.colorPipeline}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[10px]">LIGHTING PHILOSOPHY</span>
                    <span className="text-white mt-0.5 block">{selectedDirectorForDrawer.lightingPhilosophy}</span>
                  </div>
                </div>
              </div>

              {/* Awards & Clients */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">
                    NOTABLE CLIENTS
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDirectorForDrawer.clients.map((c) => (
                      <span
                        key={c}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-white/80"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">
                    RECOGNITION &amp; AWARDS
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDirectorForDrawer.awards.map((a) => (
                      <span
                        key={a}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-white/80"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Booking Actions */}
              <div className="pt-6 border-t border-white/10 space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`https://wa.me/919187233615?text=${encodeURIComponent(
                      `Hello Viyana Productions! I would like to check availability and treatment details for director ${selectedDirectorForDrawer.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 font-mono text-xs uppercase tracking-wider font-semibold transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Inquire via WhatsApp Desk ↗</span>
                  </a>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white text-black font-mono text-xs uppercase tracking-wider font-semibold hover:bg-brand-light transition-colors"
                  >
                    <span>Submit Campaign Brief →</span>
                  </Link>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. BOTTOM CALLOUT */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-12 border-t border-[#e7e6e2] bg-[#f4f3f0] text-center relative overflow-hidden">
        <div className="container mx-auto max-w-4xl space-y-4 relative z-10">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#55534e] block font-semibold">
            TELL US ABOUT YOUR PROJECT.
          </span>
          <h2 className="section-title">
            Have a story <em>in mind?</em>
          </h2>
          <p className="text-sm sm:text-base text-[#4b5563] font-normal max-w-lg mx-auto">
            Tell us a little about your project, and let&apos;s explore how we can bring it to life.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-4 rounded-full bg-[#111827] text-white font-mono text-xs uppercase tracking-widest font-bold hover:bg-neutral-800 transition-all shadow-lg hover:scale-105"
            >
              START A CONVERSATION →
            </Link>
            <a
              href="https://wa.me/919187233615?text=Hello%20Viyana%20Productions,%20I'd%20like%20to%20consult%20with%20an%20executive%20producer%20about%20your%20directing%20roster."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-white hover:bg-[#fbfaf8] text-[#111827] border border-[#d6d4ce] font-mono text-xs uppercase tracking-widest transition-colors inline-flex items-center gap-2"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Producer Desk ↗</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
