"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { Helmet } from "react-helmet-async";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VideoModal from "@/components/VideoModal";
import { projects } from "@/data/projects";
import { clientMarqueeCards } from "@/data/clients";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Play,
  Box,
  Award,
  Video,
  Globe,
  Film,
  Camera,
  Layers,
  MonitorPlay,
  CheckCircle2,
  Maximize2,
  Smartphone,
  LayoutGrid,
  SlidersHorizontal,
  Sparkles,
  Mic,
} from "lucide-react";

// Curated 7 services featured in Home Page Selected Works
const HOME_SELECTED_SLUGS = [
  "product-shoot",
  "podcast-production",
  "models-portfolio-shoots",
  "influencer-shoot",
  "graphic-design-and-visual-identity",
  "advertisement",
  "commercial-ads",
] as const;

const FILTER_TABS: { id: string; label: string; slugs?: string[] }[] = [
  { id: "ALL", label: "ALL WORKS (07)" },
  {
    id: "SHOOTS",
    label: "SHOOTS & REELS",
    slugs: ["product-shoot", "models-portfolio-shoots", "influencer-shoot"],
  },
  {
    id: "STUDIO",
    label: "PODCAST, DESIGN & ADS",
    slugs: ["podcast-production", "graphic-design-and-visual-identity", "advertisement", "commercial-ads"],
  },
];

const HOME_THUMBNAIL_BY_SLUG: Record<string, { image: string; objectPosition?: string }> = {
  "product-shoot": {
    image: "/images/product-shoot/07-antique-gold-necklace-chess.jpg",
    objectPosition: "object-center",
  },
  "podcast-production": {
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=800&auto=format&fit=crop",
    objectPosition: "object-center",
  },
  "models-portfolio-shoots": {
    image: "/images/model-shoot/DSC06200 .jpg",
    objectPosition: "object-[50%_20%]",
  },
  "influencer-shoot": {
    image: "/images/influencer-thumbs/inf-production.jpg",
    objectPosition: "object-[50%_20%]",
  },
  "graphic-design-and-visual-identity": {
    image: "/images/product-shoot/06-luxury-skincare-composition.jpg",
    objectPosition: "object-center",
  },
  advertisement: {
    image: "/images/advertisement/thumb-rohith-ad.jpg",
    objectPosition: "object-[50%_20%]",
  },
  "commercial-ads": {
    image: "/images/commercial-ads/thumb-main-video.jpg",
    objectPosition: "object-center",
  },
};

const getHomeWorkCardData = (project: (typeof projects)[number]) => {
  const isPodcast = project.slug === "podcast-production";
  const thumbOverride = HOME_THUMBNAIL_BY_SLUG[project.slug];
  return {
    title: isPodcast ? "PODCAST SHOOT" : project.title,
    category: isPodcast ? "PODCAST SHOOT" : project.category,
    image: thumbOverride?.image || project.thumbnail || project.gallery[0],
    objectPosition: thumbOverride?.objectPosition || "object-center",
  };
};



// Major video production services for the floating staggered slider
const floatingServices = [
  {
    title: "Commercial Ads",
    subtitle: "High-impact TV & digital commercials",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=75&w=720&auto=format&fit=crop",
    link: "/services/commercial-ads",
    offset: "normal",
  },
  {
    title: "Cinematic Content Shoot",
    subtitle: "Large format cinema lighting & craft",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=75&w=720&auto=format&fit=crop",
    link: "/services/cinematic-content-shoot",
    offset: "low",
  },
  {
    title: "Advertisement",
    subtitle: "Brand storytelling & campaign films",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=75&w=720&auto=format&fit=crop",
    link: "/services/advertisement",
    offset: "high",
  },
  {
    title: "Models Portfolio Shoots",
    subtitle: "Editorial & fashion portfolio photography",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=75&w=720&auto=format&fit=crop",
    link: "/services/models-portfolio-shoots",
    offset: "normal",
  },
  {
    title: "Vertical Series",
    subtitle: "Short-form mobile-first content series",
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=75&w=720&auto=format&fit=crop",
    link: "/services/vertical-series",
    offset: "low",
  },
  {
    title: "Web Series",
    subtitle: "Multi-episode scripted digital originals",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=75&w=720&auto=format&fit=crop",
    link: "/services/web-series",
    offset: "high",
  },
  {
    title: "Short Films",
    subtitle: "Narrative cinema & festival submissions",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=75&w=720&auto=format&fit=crop",
    link: "/services/short-films",
    offset: "normal",
  },
  {
    title: "Film Production",
    subtitle: "Full-scale feature & commercial films",
    image: "https://images.unsplash.com/photo-1569701813229-33284b643e3c?q=75&w=720&auto=format&fit=crop",
    link: "/services/film-production",
    offset: "low",
  },
  {
    title: "Graphic Design",
    subtitle: "Motion graphics, titles & visual identity",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=75&w=720&auto=format&fit=crop",
    link: "/services/graphic-design",
    offset: "high",
  },
  {
    title: "Product Shoot",
    subtitle: "E-commerce, launches & macro detail",
    image: "/images/product-shoot-dermera-1.jpg",
    link: "/services/product-shoot",
    offset: "normal",
  },
  {
    title: "Influencer Shoot",
    subtitle: "Creator content & brand collaborations",
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?q=75&w=720&auto=format&fit=crop",
    link: "/services/influencer-shoot",
    offset: "low",
  },
  {
    title: "Studio Rental",
    subtitle: "Acoustic stage & live 4K multi-cam",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=75&w=720&auto=format&fit=crop",
    link: "/services/studio-rental",
    offset: "high",
  },
  {
    title: "Podcast Production",
    subtitle: "Audio & video podcast studio sessions",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=75&w=720&auto=format&fit=crop",
    link: "/services/podcast-production",
    offset: "normal",
  },
];

// Client Testimonials data
const testimonials = [
  {
    id: 1,
    client: "Rahul K.",
    label: "Client Review / Commercial & Brand Shoot",
    quote: "Really happy with how everything turned out. The team was friendly, patient, and actually took the time to understand what we wanted. The final photos and videos came out much better than we expected. Would definitely recommend Viyana Productions.",
    videoSrc: "/showreel-video-4k-h264.mp4",
  },
  {
    id: 2,
    client: "Priya S.",
    label: "Client Review / Shoot & Editing",
    quote: "We had a great experience working with Viyana Productions. From the shoot to the editing, everything was handled really well. The team made us feel comfortable during the shoot, which made a big difference.",
    videoSrc: "/website-video-2.mp4",
  },
  {
    id: 3,
    client: "Arjun M.",
    label: "Client Review / Creative Direction",
    quote: "What I liked most was how easy the team was to work with. We had a few ideas in mind, and they helped us turn them into something that actually looked professional. Very happy with the final result.",
    videoSrc: "/showreel-video-4k-h264.mp4",
  },
  {
    id: 4,
    client: "Sneha R.",
    label: "Client Review / Brand Content",
    quote: "The whole experience was smooth from start to finish. They were open to our suggestions and made changes whenever we needed them. The final content looked clean, creative, and perfect for our brand.",
    videoSrc: "/website-video-2.mp4",
  },
  {
    id: 5,
    client: "Kiran R.",
    label: "Client Review / Video Production",
    quote: "Honestly, it was a really good experience. The team was professional but also very easy-going. They understood what we were looking for and delivered great-quality content. I’d definitely choose Viyana Productions again.",
    videoSrc: "/showreel-video-4k-h264.mp4",
  },
];

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Signature Showreel modal trigger
  const openSignatureShowreelModal = () => {
    setActiveModalVideo({
      src: "/showreel-master.mp4",
      title: "Viyana Cinematic Visual Reel",
      category: "SIGNATURE SHOWREEL",
    });
  };

  // Video modal state
  const [activeModalVideo, setActiveModalVideo] = useState<{
    src: string;
    title: string;
    category: string;
  } | null>(null);

  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  const selectedWorkSectionRef = useRef<HTMLElement>(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState("ALL");
  const [viewMode, setViewMode] = useState<"spotlight" | "grid">("spotlight");

  const homeSelectedProjects = useMemo(() => {
    return HOME_SELECTED_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(
      (p): p is NonNullable<typeof p> => Boolean(p)
    );
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === "ALL") return homeSelectedProjects;
    const tab = FILTER_TABS.find((t) => t.id === selectedFilter);
    if (!tab || !tab.slugs) return homeSelectedProjects;
    return homeSelectedProjects.filter((p) => tab.slugs!.includes(p.slug));
  }, [selectedFilter, homeSelectedProjects]);

  const handleFilterChange = (id: string) => {
    setSelectedFilter(id);
    setSpotlightIndex(0);
  };

  return (
    <main
      ref={containerRef}
      className="home-cinematic relative w-full bg-[#fbfaf8] text-[#20201e] min-h-screen overflow-x-hidden selection:bg-[#111827] selection:text-white font-sans"
    >
      <SEO
        title="Video Production Company in Bangalore | Viyana Productions"
        description="Viyana Productions is a creative video production company delivering cinematic films, commercial ads, branded content, and professional video production services."
        keywords="video production company, creative production agency, video production services, corporate video production, brand film production, video production company in bangalore, video production agency in bangalore"
        ogTitle="Viyana Productions | Creative Video Production Company in Bangalore"
        ogType="website"
        ogDescription="Discover Viyana Productions, a creative video production company specializing in cinematic storytelling, commercial advertisements, branded content, and professional filmmaking."
        ogUrl="https://viyana.productions"
        ogSiteName="Viyana Productions"
        ogImage="https://viyana.productions/logo-black.png"
        twitterSite="https://twitter.com/"
        twitterTitle="Viyana Productions | Professional  Video Production Company in Bangalore"
        twitterDescription="Bring your ideas to life with Viyana Productions. We create captivating films, engaging commercials, and dynamic branded videos that tell your unique story. Let's turn your vision into reality!"
        author="Akshay"
        canonical="https://viyana.productions"
        robots="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        publisher="Viyana Productions"
        ogLocale="en_US"
      />

      <Navbar />

      {/* 1. HERO SECTION (CLEAN SPLIT LAYOUT: EDITORIAL HEADING + 2 LINES + BUTTONS ON LEFT, CAMPAIGN POSTER IMAGE ON RIGHT) */}
      <header className="relative w-full bg-[#fbfaf8] text-[#20201e] pt-24 sm:pt-28 pb-7 sm:pb-10 px-4 sm:px-6 lg:px-12 border-b border-[#e7e6e2]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Side: Heading, 2 Lines About Viyana Productions & Action Buttons */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5 sm:space-y-6">
            <div className="eyebrow">
              <span className="eyebrow-bullet" />
              <span>Viyana Productions · Bengaluru</span>
            </div>

            <h1 className="page-title max-w-2xl">
              Cinematic Visuals{" "}
              <em>
                Built for Your Brand.
              </em>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-[#4b5563] leading-relaxed max-w-xl">
              Viyana Productions is a Bangalore-based creative production studio crafting commercial ads, product shoots, and model portfolios. From concept to final cut, we produce purposeful films and photography that keep your brand memorable every day.
            </p>

            {/* Buttons below */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <button
                type="button"
                onClick={openSignatureShowreelModal}
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-[#111827] hover:bg-[#1f2937] text-white font-mono text-xs uppercase tracking-wider font-semibold shadow-sm transition-all active:scale-95 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current text-white" />
                <span>WATCH REELS</span>
              </button>
              <a
                href="/portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-white hover:bg-[#f4f3f0] border border-[#d6d4ce] text-[#111827] font-mono text-xs uppercase tracking-wider font-semibold shadow-sm transition-all active:scale-95 cursor-pointer"
                title="Open Viyana Portfolio"
              >
                <span>VIYANA PORTFOLIO</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Side: Featured Campaign Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <Link
              to="/contact"
              className="group block w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[430px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#e7e6e2] bg-white shadow-[0_22px_55px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.015]"
              title="Book Now for Shoot"
            >
              <img
                src="/images/hero-table-calendar.jpg"
                alt="Viyana Productions Customized Table Calendar — Book Now for Shoot"
                className="w-full h-auto max-h-[480px] sm:max-h-[530px] object-contain block"
              />
            </Link>
          </div>
        </div>
      </header>

      {/* 2. ONE TEAM FROM FIRST IDEA TO FINAL FILM (DIRECTLY BELOW HERO WITH SMOOTH ANIMATIONS) */}
      <section className="relative w-full py-8 sm:py-10 lg:py-12 px-5 sm:px-8 lg:px-16 border-t border-[#e7e6e2] bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-5 sm:space-y-6 relative z-10">
          {/* Section Head */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#55534e] block mb-3 font-semibold px-3 py-1 rounded-full bg-[#fbfaf8] border border-[#e7e6e2] w-fit shadow-sm">
              04 / PRODUCTION ARCHITECTURE
            </span>
            <h2 className="section-title">
              One team from first idea to <em>final film.</em>
            </h2>
            <p className="text-base sm:text-lg text-[#4b5563] font-medium leading-relaxed mt-3">
              A disciplined 5-stage production pipeline designed for creative clarity, transparent collaboration, and broadcast-grade finishing.
            </p>
          </motion.div>

          {/* 5-Step Process Flow */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="p-5 sm:p-7 rounded-3xl bg-[#fbfaf8] border border-[#ebe8e2] shadow-[0_18px_50px_rgba(0,0,0,0.04)] space-y-5"
          >
            <div className="border-b border-[#e7e6e2] pb-5 flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#111827] font-bold">
                END-TO-END WORKFLOW PIPELINE
              </span>
              <span className="text-xs font-mono text-[#777671] font-semibold">5 PHASES • 100% TRANSPARENCY</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
              {[
                {
                  step: "01",
                  title: "CONCEPT & SCRIPT",
                  desc: "Creative strategy, pitch deck, scriptwriting & storyboard.",
                },
                {
                  step: "02",
                  title: "PRE-PRODUCTION",
                  desc: "Casting, technical recce, production design & scheduling.",
                },
                {
                  step: "03",
                  title: "SHOOT & DIRECTION",
                  desc: "Arri/RED camera package, precision cinema lighting & live feeds.",
                },
                {
                  step: "04",
                  title: "EDIT & COLOR",
                  desc: "Narrative assembly, DaVinci Resolve ACES grade, sound & VFX.",
                },
                {
                  step: "05",
                  title: "DELIVERY & CUTS",
                  desc: "Broadcast masters, 4K web masters & high-impact vertical cuts.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -5, transition: { duration: 0.25 } }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative p-5 sm:p-6 rounded-2xl bg-white border border-[#e7e6e2] hover:border-[#ca8a04]/60 hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] transition-colors duration-300 flex flex-col justify-between min-h-[160px] group ${
                    idx === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-4">
                    <span className="font-bold text-[#111827] px-2.5 py-1 rounded-full bg-[#fbfaf8] border border-[#e7e6e2] group-hover:border-[#ca8a04]/50 transition-colors">
                      {item.step}
                    </span>
                    {idx < 4 && (
                      <span className="hidden lg:inline text-[#9ca3af] font-bold group-hover:translate-x-1 group-hover:text-[#ca8a04] transition-all">
                        →
                      </span>
                    )}
                  </div>
                  <div>
                    <strong className="text-sm font-display font-bold text-[#111827] block uppercase tracking-tight mb-2">
                      {item.title}
                    </strong>
                    <p className="text-xs text-[#4b5563] leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. COMPANY IMPACT BAND & 4-COLUMN STATS GRID (VE-BAND) */}
      <section className="relative w-full py-8 sm:py-10 lg:py-12 px-5 sm:px-8 lg:px-16 border-t border-[#e7e6e2] bg-[#fbfaf8] overflow-hidden">
        {/* Subtle Warm Ambient Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[radial-gradient(circle_at_top,rgba(202,138,4,0.06)_0%,rgba(202,138,4,0.02)_50%,transparent_80%)] pointer-events-none blur-2xl" />

        <div className="relative z-10 max-w-7xl mx-auto space-y-5 sm:space-y-7">
          {/* Two-Column Section Head */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-end">
            <div className="lg:col-span-7">
              <h2 className="section-title">
                Video production that moves <br className="sm:hidden" />
                <em>people &amp; brands.</em>
              </h2>
            </div>
            <div className="lg:col-span-5 text-sm sm:text-base text-[#4b5563] font-medium leading-relaxed space-y-2.5 sm:space-y-3">
              <p>
                From the first idea to the final frame, Viyana Productions creates cinematic visual content that helps brands tell their story, showcase their products, and connect with their audience.
              </p>
              <p className="text-[10px] sm:text-xs md:text-sm font-mono uppercase tracking-wider text-[#777671] leading-relaxed">
                CORPORATE FILMS • PRODUCT VIDEOS • INDUSTRIAL FILMS • <br className="sm:hidden" />
                BRAND FILMS • DOCUMENTARIES • COMMERCIALS
              </p>
            </div>
          </div>

          {/* 4-Column Stat Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {[
              { stat: "1+", label: "YEAR OF CREATIVE EXPERIENCE" },
              { stat: "10+", label: "PROJECTS COMPLETED" },
              { stat: "15+", label: "VIDEOS PRODUCED" },
              { stat: "BENGALURU", label: "BASED PRODUCTION STUDIO" },
            ].map((item) => (
              <div
                key={item.stat}
                className="group relative p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-[#ebe8e2] shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:border-[#ca8a04]/50 hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between min-h-[110px] sm:min-h-[130px] overflow-hidden"
              >
                {/* Subtle top-right specular rim light on hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#ca8a04]/10 to-transparent rounded-bl-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <strong
                  className={`font-display font-extrabold text-[#111827] tracking-tight block leading-none ${
                    item.stat.length > 5
                      ? "text-base min-[360px]:text-[1.1rem] min-[400px]:text-xl sm:text-2xl md:text-lg lg:text-2xl xl:text-3xl"
                      : "text-2xl min-[360px]:text-3xl sm:text-4xl md:text-4xl lg:text-5xl"
                  }`}
                >
                  {item.stat}
                </strong>
                <span className="text-[10px] sm:text-xs md:text-sm text-[#6b7280] font-normal mt-2.5 sm:mt-3 block leading-relaxed uppercase tracking-wider font-mono">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-1 sm:pt-2">
            <Link
              to="/work"
              className="group w-full sm:w-auto text-center px-8 py-4 rounded-full bg-[#111827] text-white hover:bg-black font-mono text-xs uppercase tracking-wider font-bold hover:shadow-[0_12px_28px_rgba(17,24,39,0.22)] active:scale-95 transition-all flex items-center justify-center gap-2.5 shadow-[0_8px_24px_rgba(17,24,39,0.16)] cursor-pointer"
            >
              <span>OUR WORK</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/contact"
              className="group w-full sm:w-auto text-center px-8 py-4 rounded-full bg-white border border-[#dfdbd2] hover:border-[#111827] text-[#111827] font-mono text-xs uppercase tracking-wider font-medium hover:bg-[#fdfcf9] active:scale-95 transition-all flex items-center justify-center gap-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.03)]"
            >
              <span>START A PROJECT</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-[#111827]" />
            </Link>
          </div>

        </div>
      </section>

      {/* 4. SELECTED WORKS (EXPANDING KINETIC FILM CURTAIN SHOWING ALL SERVICES) */}
      <section
        ref={selectedWorkSectionRef}
        id="selected-work"
        className="relative w-full py-8 sm:py-10 lg:py-12 px-5 sm:px-8 lg:px-16 border-t border-[#e7e6e2] bg-white overflow-hidden"
      >
        <div className="max-w-7xl mx-auto space-y-5 sm:space-y-6 relative z-10">
          {/* Top Header Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-5"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="eyebrow">
                <span className="eyebrow-bullet" />
                <span>SELECTED WORK · CINEMA ARCHIVE</span>
              </div>
              <h2 className="section-title">
                Selected <em>Works.</em>
              </h2>
              <p className="section-note">
                Commercials, brand films, and cinema productions crafted for broadcast &amp; digital impact.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 flex-wrap">
              {/* View Mode Toggle: Spotlight Stage vs Bento Grid */}
              <div className="flex items-center p-1 rounded-full bg-[#f4f3f0] border border-[#e7e6e2]">
                <button
                  type="button"
                  onClick={() => setViewMode("spotlight")}
                  aria-label="Spotlight Stage View"
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                    viewMode === "spotlight"
                      ? "bg-[#111827] text-white shadow-sm"
                      : "text-[#55534e] hover:text-[#111827]"
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">STAGE</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid View"
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-[#111827] text-white shadow-sm"
                      : "text-[#55534e] hover:text-[#111827]"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">ALL GRID</span>
                </button>
              </div>

              <Link
                to="/work"
                className="px-5 py-2.5 border border-[#dfdbd2] hover:border-[#111827] bg-white rounded-full text-xs font-mono tracking-wider uppercase text-[#111827] hover:bg-[#111827] hover:text-white transition-all flex items-center gap-2 group font-bold"
              >
                <span>VIEW ALL ({String(projects.length).padStart(2, "0")})</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Category Filter Pills Dock */}
          <div className="overflow-x-auto ve-scrollbar-none py-1">
            <div className="flex items-center gap-2 min-w-max">
              {FILTER_TABS.map((tab) => {
                const isActive = selectedFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleFilterChange(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#111827] text-white font-bold shadow-sm"
                        : "bg-[#fbfaf8] border border-[#e7e6e2] text-[#4b5563] hover:border-[#111827] hover:text-[#111827] font-medium"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {viewMode === "spotlight" ? (
            <div className="space-y-4">
              {/* Desktop: Expanding Kinetic Film Curtain (Selected Works) */}
              <div className="hidden lg:flex w-full h-[430px] xl:h-[460px] gap-2 select-none">
                {filteredProjects.map((project, idx) => {
                  const isActive = idx === Math.min(spotlightIndex, filteredProjects.length - 1);
                  const globalNum = String(idx + 1).padStart(2, "0");
                  const cardMeta = getHomeWorkCardData(project);

                  return (
                    <Link
                      key={project.slug}
                      to={`/work/${project.slug}`}
                      onMouseEnter={() => setSpotlightIndex(idx)}
                      onFocus={() => setSpotlightIndex(idx)}
                      className={`group relative h-full rounded-2xl xl:rounded-3xl overflow-hidden transition-[flex-grow,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? "flex-[4.5] min-w-[320px] border-2 border-[#ca8a04] shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
                          : "flex-[0.8] min-w-[64px] border border-[#e7e6e2] bg-[#141413] hover:border-[#ca8a04]/50"
                      }`}
                    >
                      <img
                        src={cardMeta.image}
                        alt={cardMeta.title}
                        loading={idx < 4 ? "eager" : "lazy"}
                        decoding="async"
                        className={`absolute inset-0 w-full h-full object-cover ${cardMeta.objectPosition} transition-all duration-700 ease-out ${
                          isActive
                            ? "scale-100 brightness-95"
                            : "scale-110 brightness-[0.42] saturate-50"
                        }`}
                      />

                      <div
                        className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
                          isActive
                            ? "bg-gradient-to-t from-black/92 via-black/35 to-black/20"
                            : "bg-black/35"
                        }`}
                      />

                      {/* Top Number Pill */}
                      <div className={`relative z-10 flex items-center justify-between gap-2 ${isActive ? "p-5" : "p-3 justify-center"}`}>
                        <span
                          className={`font-mono text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full transition-colors ${
                            isActive
                              ? "bg-[#ca8a04] text-black"
                              : "bg-black/70 text-white/90 border border-white/20"
                          }`}
                        >
                          {globalNum}
                        </span>
                        {isActive && (
                          <span className="px-3 py-1 rounded-full bg-black/75 border border-white/20 text-[10px] font-mono uppercase tracking-widest text-white font-semibold">
                            {cardMeta.category}
                          </span>
                        )}
                      </div>

                      {/* Collapsed Vertical Spine Label */}
                      {!isActive && (
                        <div className="absolute inset-x-0 bottom-4 top-11 flex items-center justify-center pointer-events-none px-1">
                          <span className="[writing-mode:vertical-rl] rotate-180 font-mono text-[10px] uppercase tracking-[0.18em] text-white/90 font-semibold whitespace-nowrap truncate max-h-[340px]">
                            {cardMeta.title}
                          </span>
                        </div>
                      )}

                      {/* Active Expanded Editorial Overlay */}
                      <div
                        className={`absolute inset-x-0 bottom-0 p-5 xl:p-7 z-10 transition-all duration-500 ${
                          isActive
                            ? "opacity-100 translate-y-0 delay-100"
                            : "opacity-0 translate-y-6 pointer-events-none"
                        }`}
                      >
                        <div className="flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-widest text-amber-300 font-semibold mb-1.5">
                          <span>{project.client}</span>
                          <span>•</span>
                          <span>{project.year}</span>
                        </div>

                        <h3 className="font-serif text-2xl xl:text-3xl text-white font-normal leading-[1.08] tracking-tight mb-2">
                          {cardMeta.title}
                        </h3>

                        <p className="text-xs xl:text-sm text-white/80 line-clamp-2 max-w-lg leading-relaxed mb-3.5">
                          {project.description}
                        </p>

                        <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-4">
                          <span className="text-[10.5px] font-mono text-white/65 truncate max-w-[58%]">
                            {project.deliverableType}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#111827] font-mono text-[10.5px] font-bold uppercase tracking-wider group-hover:bg-amber-400 transition-colors shrink-0">
                            <span>EXPLORE CASE</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Mobile & Tablet: Clean Responsive Showcase Grid Showing All Selected Works */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-3.5 sm:gap-4">
                {filteredProjects.map((project, idx) => {
                  const globalNum = String(idx + 1).padStart(2, "0");
                  const cardMeta = getHomeWorkCardData(project);

                  return (
                    <Link
                      key={project.slug}
                      to={`/work/${project.slug}`}
                      className={`group relative h-[240px] sm:h-[270px] rounded-2xl overflow-hidden border border-[#e7e6e2] bg-[#141413] p-4 sm:p-5 flex flex-col justify-between shadow-sm active:scale-[0.99] transition-all ${
                        idx === filteredProjects.length - 1 && filteredProjects.length % 2 === 1
                          ? "sm:col-span-2"
                          : ""
                      }`}
                    >
                      <img
                        src={cardMeta.image}
                        alt={cardMeta.title}
                        loading="lazy"
                        decoding="async"
                        className={`absolute inset-0 w-full h-full object-cover ${cardMeta.objectPosition} brightness-90 group-hover:scale-105 transition-transform duration-500`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/40 to-black/25 pointer-events-none" />

                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#ca8a04] text-black font-mono text-[10px] font-bold shrink-0">
                          {globalNum}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-black/75 border border-white/20 text-[9.5px] font-mono uppercase tracking-wider text-white truncate max-w-[75%]">
                          {cardMeta.category}
                        </span>
                      </div>

                      <div className="relative z-10 space-y-1.5 mt-auto">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 block truncate">
                          {project.client} • {project.year}
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl text-white leading-tight line-clamp-1">
                          {cardMeta.title}
                        </h3>
                        <p className="text-xs text-white/80 line-clamp-2">
                          {project.description}
                        </p>
                        <div className="pt-1 flex items-center justify-between gap-2 text-[10.5px] font-mono font-bold uppercase tracking-wider text-white">
                          <span>EXPLORE CASE STUDY</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Compact Status Line */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#e7e6e2] text-[11px] font-mono text-[#55534e]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#ca8a04]" />
                  <span>SELECTED WORKS ({String(filteredProjects.length).padStart(2, "0")}) • HOVER OR TAP ANY WORK</span>
                </div>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className="text-[#111827] hover:text-[#ca8a04] font-bold uppercase tracking-wider cursor-pointer"
                >
                  VIEW IN GRID →
                </button>
              </div>
            </div>
          ) : (
            /* View Mode 2: Balanced Bento Showcase Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredProjects.map((project, idx) => {
                const cardMeta = getHomeWorkCardData(project);
                const displayNumber = String(idx + 1).padStart(2, "0");
                const isLast = idx === filteredProjects.length - 1;
                const spanTabletFull = isLast && filteredProjects.length % 2 === 1;
                const spanDesktopFull = isLast && filteredProjects.length % 3 === 1;

                return (
                  <motion.div
                    key={project.slug}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
                    className={`${spanTabletFull ? "sm:col-span-2" : ""} ${
                      spanDesktopFull ? "lg:col-span-3" : "lg:col-span-1"
                    }`}
                  >
                    <Link
                      to={`/work/${project.slug}`}
                      className={`group relative flex flex-col aspect-[4/3] sm:aspect-[16/11] ${
                        spanDesktopFull ? "lg:aspect-[24/10]" : ""
                      } rounded-2xl sm:rounded-3xl overflow-hidden border border-[#e7e6e2] bg-[#141413] shadow-[0_14px_38px_rgba(0,0,0,0.08)] hover:border-[#ca8a04]/70 hover:shadow-[0_20px_48px_rgba(0,0,0,0.14)] transition-all duration-300`}
                      aria-label={`View ${cardMeta.title} service`}
                    >
                      <img
                        src={cardMeta.image}
                        alt={`${cardMeta.title} - ${cardMeta.category}`}
                        loading="lazy"
                        width="540"
                        height="370"
                        decoding="async"
                        className={`object-cover ${cardMeta.objectPosition} w-full h-full absolute inset-0 group-hover:scale-105 transition-transform duration-700 ease-out`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15 pointer-events-none" />

                      <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between gap-3">
                        <span className="px-3 py-1 bg-black/80 text-[10px] font-mono font-bold tracking-wider uppercase text-white rounded-full border border-white/20 truncate max-w-[75%]">
                          {cardMeta.category}
                        </span>
                        <span className="text-[11px] font-mono font-bold tracking-widest text-white bg-black/80 px-2.5 py-1 rounded-xl border border-white/20 shrink-0">
                          {displayNumber}
                        </span>
                      </div>

                      <div className="relative z-10 p-4 sm:p-6 mt-auto space-y-1.5">
                        <div className="flex items-center gap-2 text-[10px] font-mono text-amber-300 tracking-widest uppercase font-semibold">
                          <span>{project.year}</span>
                          <span>•</span>
                          <span className="truncate">{project.client}</span>
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl text-white leading-tight line-clamp-1">
                          {cardMeta.title}
                        </h3>
                        <div className="flex items-center justify-between text-xs font-mono text-white/75 pt-2 border-t border-white/15">
                          <span className="truncate max-w-[65%] font-medium text-[#fbf7ee]/75">
                            {project.deliverableType}
                          </span>
                          <span className="text-white font-bold group-hover:translate-x-1 transition-transform shrink-0 ml-2 flex items-center gap-1">
                            <span>CASE STUDY</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* MODELS & PORTFOLIO DIRECTION (WHERE CHARACTER MEETS CINEMATIC LIGHT) */}
      <section className="bg-portfolio-soft relative w-full py-8 sm:py-10 lg:py-12 px-5 sm:px-8 lg:px-16 border-t border-[#e7e6e2] bg-[#f4f3f0] text-[#20201e] overflow-hidden">
        {/* Subtle Ambient Radial Glow Mesh */}
        <div
          className="absolute top-1/3 right-1/4 w-[750px] h-[450px] bg-[radial-gradient(circle,rgba(202,138,4,0.06)_0%,rgba(166,142,103,0.04)_60%,transparent_80%)] blur-3xl pointer-events-none rounded-full"
          style={{ contain: "strict", transform: "translateZ(0)" }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            {/* Left Column: Content */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              <h2 className="section-title">
                Where character meets <br className="hidden sm:inline" />
                <em>cinematic light.</em>
              </h2>

              <div className="space-y-4 text-base sm:text-lg text-[#4b5563] font-medium leading-relaxed">
                <p>
                  Beyond traditional portraiture, Viyana Productions approaches model portfolios and commercial fashion shoots with the rigor of a cinema set. Every frame is composed with intentional lighting, authentic cultural presence, and high-fashion aesthetics that capture both vulnerability and undeniable strength.
                </p>
                <p>
                  From traditional Indian haute couture and saree editorials to modern commercial brand portfolios, we curate the entire visual atmosphere—mastering key-to-fill ratios, jewelry and textile illumination, and character-driven movement.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto">
                <Link
                  to="/work/models-portfolio-shoots"
                  className="group w-full sm:w-auto text-center px-8 py-4 rounded-full bg-[#111827] text-white hover:bg-black font-mono text-xs uppercase tracking-wider font-bold hover:shadow-[0_12px_28px_rgba(17,24,39,0.22)] active:scale-95 transition-all shadow-[0_8px_24px_rgba(17,24,39,0.16)] inline-flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <span>VIEW MODEL PORTFOLIOS</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="group w-full sm:w-auto text-center px-8 py-4 rounded-full bg-white hover:bg-[#fdfcf9] border border-[#dfdbd2] hover:border-[#111827] text-[#111827] font-mono text-xs uppercase tracking-wider transition-all inline-flex items-center justify-center gap-2.5 active:scale-95 shadow-[0_4px_14px_rgba(0,0,0,0.03)]"
                >
                  <span>BOOK A PORTFOLIO SHOOT</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Model Image with Luxury Dual-Border Halo */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md lg:max-w-none aspect-[4/5] rounded-3xl p-1 bg-gradient-to-br from-[#e7e6e2] via-[#ffffff] to-[#d6d3cb] shadow-[0_24px_55px_-15px_rgba(20,20,18,0.2)] group">
                <div className="w-full h-full rounded-[22px] overflow-hidden bg-[#141413] relative">
                  <img
                    src="/images/models-portfolio-saree.jpg"
                    alt="Viyana Productions Models Portfolio Shoot"
                    loading="lazy"
                    decoding="async"
                    width="480"
                    height="600"
                    className="w-full h-full object-cover object-[center_top] filter contrast-[1.05] brightness-95 group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. CLIENT STORIES VIDEO TESTIMONIALS (AUTOMATIC RUNNING MARQUEE) */}
      <section className="relative w-full py-8 sm:py-10 lg:py-12 border-t border-[#e7e6e2] bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 space-y-4">
          {/* Header without arrow buttons */}
          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#55534e] block mb-3 font-semibold px-2.5 py-1 rounded-full bg-[#f7f6f3] border border-[#e7e6e2] w-fit">
              03 / CLIENT PERSPECTIVES
            </span>
            <h2 className="section-title">
              Client stories, not just <em>client logos.</em>
            </h2>
            <p className="text-base sm:text-lg text-[#4b5563] font-medium leading-relaxed mt-3">
              Real client feedback that shows how brands and creators experience Viyana Productions&apos; planning, production, and delivery on shoots, films, and visual content.
            </p>
          </div>
        </div>

        {/* Automatic Smooth Continuous Scrolling Track */}
        <div className="relative w-full mt-6 sm:mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_4%,black_96%,transparent)]">
          <div className="ve-testimonial-track py-3">
            {[...testimonials, ...testimonials].map((item, idx) => (
              <article
                key={`${item.id}-${idx}`}
                className="group shrink-0 w-[84vw] sm:w-[460px] md:w-[500px] mx-3 sm:mx-4 p-6 sm:p-8 rounded-3xl bg-white border border-[#ebe8e2] shadow-[0_12px_32px_rgba(0,0,0,0.05)] hover:border-[#ca8a04]/50 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between select-none"
              >
                <div className="space-y-4">
                  <div className="flex items-center">
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#55534e] font-medium px-2.5 py-1 rounded-full bg-[#f7f6f3] border border-[#e7e6e2]">
                      {item.label}
                    </span>
                  </div>

                  <blockquote className="text-sm sm:text-base md:text-lg font-display font-medium text-[#20201e] leading-relaxed italic">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-4 mt-4 border-t border-[#e7e6e2] flex items-center justify-between">
                  <cite className="text-xs sm:text-sm font-mono uppercase tracking-wider text-[#111827] font-semibold not-italic">
                    — {item.client}
                  </cite>
                  <div className="flex items-center gap-0.5 text-[#ca8a04] text-xs tracking-widest select-none" aria-label="5 stars rating">
                    ★★★★★
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLIENT LOGOS (SINGLE HORIZONTAL ROW — COMPACT, NO SHADOWS, ANIMATED) */}
      <section className="relative w-full py-8 sm:py-10 border-t border-[#e7e6e2] bg-[#fbfaf8] overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto px-5 sm:px-8 text-center mb-5 sm:mb-6 relative z-10"
        >
          <h2 className="section-title">
            Client <em>Logos.</em>
          </h2>
        </motion.div>

        {/* Centered Single Horizontal Line */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-3 gap-2 sm:gap-5 items-center">
            {clientMarqueeCards.map((card, cardIdx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -3, scale: 1.02 }}
                transition={{
                  duration: 0.45,
                  delay: cardIdx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group h-[60px] sm:h-[88px] rounded-xl sm:rounded-2xl px-2 sm:px-5 py-2 flex items-center justify-center select-none ${card.bgClass}`}
              >
                <img
                  src={card.logo}
                  alt={card.name}
                  loading="lazy"
                  decoding="async"
                  className="max-h-8 sm:max-h-14 w-auto max-w-[90%] object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BUILT FOR BRANDS WITH BIG IDEAS (WHAT WE CREATE + BOTTOM CTA) */}
      <section className="bg-portfolio-soft relative w-full py-8 sm:py-10 lg:py-12 px-5 sm:px-8 lg:px-16 border-t border-[#e7e6e2] bg-[#f4f3f0] overflow-hidden">
        {/* Subtle background ambient depth */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[750px] h-[400px] bg-[radial-gradient(circle,rgba(202,138,4,0.05)_0%,transparent_80%)] rounded-full blur-3xl pointer-events-none"
          style={{ contain: "strict", transform: "translateZ(0)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto space-y-5 sm:space-y-7">
          {/* Top Section Header */}
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#55534e] block font-semibold px-3 py-1 rounded-full bg-white border border-[#e7e6e2] w-fit shadow-sm">
              WHAT WE CREATE
            </span>
            <h2 className="section-title">
              Built for brands with <em>big ideas.</em>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[#4b5563] font-medium leading-relaxed pt-1 max-w-2xl">
              From startups and growing businesses to established brands, Viyana Productions creates impactful visual content that brings ideas to life and helps businesses connect with their audience.
            </p>
          </div>

          {/* ORBITAL HUB & SPOKE SHOWCASE (WHAT WE CREATE) */}
          <div className="relative w-full max-w-6xl mx-auto py-6 sm:py-8 lg:py-10 px-4 sm:px-8 lg:px-10 rounded-[32px] sm:rounded-[40px] bg-gradient-to-b from-[#ffffff] via-[#f8fafc] to-[#ffffff] border border-[#ebe8e2] shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden">
            {/* Ambient Neutral Soft Canvas Depth */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[700px] h-[550px] sm:h-[700px] bg-[radial-gradient(circle,rgba(0,0,0,0.03)_0%,rgba(0,0,0,0.01)_40%,transparent_70%)] blur-3xl pointer-events-none" />

            <div className="relative">
              {/* Concentric Animated Radar & Orbital Rings (Emerges from Center on Scroll) */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 flex items-center justify-center"
              >
                {/* Expanding Radar Wave Ring 1 */}
                <motion.div
                  className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] lg:w-[560px] lg:h-[560px] rounded-full border border-neutral-300/40"
                  animate={{ scale: [0.92, 1.15, 1.35], opacity: [0.4, 0.15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeOut" }}
                />
                {/* Expanding Radar Wave Ring 2 (delayed) */}
                <motion.div
                  className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] lg:w-[560px] lg:h-[560px] rounded-full border border-neutral-200/50"
                  animate={{ scale: [0.92, 1.15, 1.35], opacity: [0.35, 0.1, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeOut", delay: 2 }}
                />
                {/* Slow Rotating Outer Dashed Orbit Ring */}
                <motion.div
                  className="absolute w-[290px] h-[290px] sm:w-[380px] sm:h-[380px] lg:w-[460px] lg:h-[460px] rounded-full border border-dashed border-neutral-400/50"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                />
                {/* Middle Delicate Orbital Ring */}
                <div className="absolute w-[230px] h-[230px] sm:w-[300px] sm:h-[300px] lg:w-[360px] lg:h-[360px] rounded-full border border-neutral-300/60" />
                {/* Inner Glow Aura Ring */}
                <div className="absolute w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] lg:w-[260px] lg:h-[260px] rounded-full border border-neutral-400/40 shadow-[0_0_20px_rgba(0,0,0,0.05)]" />
              </motion.div>

              {/* SVG Connecting Diagonal Beams with Flowing Light Particles (Desktop lg+) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 hidden lg:block" viewBox="0 0 1000 620" preserveAspectRatio="none">
                {/* Line 1: Center to Top-Left (Product Shoot) - Draws outward from center */}
                <motion.line
                  x1="480" y1="285" x2="380" y2="195"
                  stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="5 7"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.65 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                />
                <motion.circle
                  r="4"
                  fill="#09090b"
                  animate={{ cx: [480, 380, 480], cy: [285, 195, 285] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                />
                <circle cx="380" cy="195" r="5.5" fill="#09090b" />
                <circle cx="380" cy="195" r="10" fill="none" stroke="#94a3b8" strokeWidth="1.5" opacity="0.8" />
                <circle cx="480" cy="285" r="5" fill="#09090b" />

                {/* Line 2: Center to Top-Right (Influencer Shoot) - Draws outward from center */}
                <motion.line
                  x1="520" y1="285" x2="620" y2="195"
                  stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="5 7"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.65 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                />
                <motion.circle
                  r="4"
                  fill="#09090b"
                  animate={{ cx: [520, 620, 520], cy: [285, 195, 285] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                />
                <circle cx="620" cy="195" r="5.5" fill="#09090b" />
                <circle cx="620" cy="195" r="10" fill="none" stroke="#94a3b8" strokeWidth="1.5" opacity="0.8" />
                <circle cx="520" cy="285" r="5" fill="#09090b" />

                {/* Line 3: Center to Bottom-Left (Podcast Shoot) - Draws outward from center */}
                <motion.line
                  x1="480" y1="335" x2="380" y2="425"
                  stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="5 7"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.65 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
                />
                <motion.circle
                  r="4"
                  fill="#09090b"
                  animate={{ cx: [480, 380, 480], cy: [335, 425, 335] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                />
                <circle cx="380" cy="425" r="5.5" fill="#09090b" />
                <circle cx="380" cy="425" r="10" fill="none" stroke="#94a3b8" strokeWidth="1.5" opacity="0.8" />
                <circle cx="480" cy="335" r="5" fill="#09090b" />

                {/* Line 4: Center to Bottom-Right (Model Shoot) - Draws outward from center */}
                <motion.line
                  x1="520" y1="335" x2="620" y2="425"
                  stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="5 7"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.65 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                />
                <motion.circle
                  r="4"
                  fill="#09090b"
                  animate={{ cx: [520, 620, 520], cy: [335, 425, 335] }}
                  transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                />
                <circle cx="620" cy="425" r="5.5" fill="#09090b" />
                <circle cx="620" cy="425" r="10" fill="none" stroke="#94a3b8" strokeWidth="1.5" opacity="0.8" />
                <circle cx="520" cy="335" r="5" fill="#09090b" />
              </svg>

              {/* Mobile / Tablet Center Emblem Display (Top Centerpiece before 2x2 Grid) */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden flex justify-center pb-5 sm:pb-6 relative z-10"
              >
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#050505] border-2 border-white/20 p-4 flex flex-col items-center justify-center text-center shadow-[0_15px_35px_rgba(0,0,0,0.2)] relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none" />
                  <img
                    src="/logo-white.png"
                    alt="Viyana Productions"
                    className="max-h-9 sm:max-h-11 w-auto max-w-[85%] object-contain relative z-10 drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]"
                  />
                </div>
              </motion.div>

              {/* 4 Satellite Cards (2x2 Grid) - Expanding outward from center on scroll */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-x-40 xl:gap-x-48 lg:gap-y-12 relative z-10">
                {[
                  {
                    id: "product-shoot",
                    title: "Product Shoot",
                    description: "Tactile macro lighting, packaging studies, and cinematic product motion.",
                    icon: Box,
                    image: "/images/product-shoot/dewexa-biocloud-cream-podium.jpg",
                    link: "/work/product-shoot",
                    position: "top-left",
                    initialX: 180,
                    initialY: 130,
                    entryDelay: 0.15,
                    floatY: -8, duration: 5, delay: 0,
                  },
                  {
                    id: "influencer-shoot",
                    title: "Influencer Shoot",
                    description: "High-retention 9:16 vertical reels and lifestyle storytelling for creators & brands.",
                    icon: Sparkles,
                    image: "/images/model-shoot/02-black-sequin-saree.jpg",
                    link: "/work/influencer-shoot",
                    position: "top-right",
                    initialX: -180,
                    initialY: 130,
                    entryDelay: 0.22,
                    floatY: 8, duration: 5.4, delay: 0.4,
                  },
                  {
                    id: "podcast-shoot",
                    title: "Podcast Shoot",
                    description: "Multi-camera 4K podcast recording, acoustic studio suites, and social cutdowns.",
                    icon: Mic,
                    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=800&auto=format&fit=crop",
                    link: "/podcast",
                    position: "bottom-left",
                    initialX: 180,
                    initialY: -130,
                    entryDelay: 0.28,
                    floatY: -7, duration: 5.8, delay: 0.8,
                  },
                  {
                    id: "model-shoot",
                    title: "Model Shoot",
                    description: "Editorial comp-cards, fashion movement, and cinematic brand lookbooks.",
                    icon: Camera,
                    image: "/images/model-shoot/01-emerald-saree-model.jpg",
                    link: "/work/models-portfolio-shoots",
                    position: "bottom-right",
                    initialX: -180,
                    initialY: -130,
                    entryDelay: 0.35,
                    floatY: 7, duration: 5.2, delay: 1.2,
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <motion.div
                      key={card.id}
                      initial={{
                        x: typeof window !== "undefined" && window.innerWidth < 1024 ? 0 : card.initialX,
                        y: typeof window !== "undefined" && window.innerWidth < 1024 ? (card.position.includes("top") ? 35 : -35) : card.initialY,
                        scale: 0.3,
                        opacity: 0,
                      }}
                      whileInView={{
                        x: 0,
                        y: 0,
                        scale: 1,
                        opacity: 1,
                      }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.85,
                        delay: card.entryDelay,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="relative"
                    >
                      <motion.div
                        animate={{ y: [0, card.floatY, 0] }}
                        transition={{ duration: card.duration, repeat: Infinity, ease: "easeInOut", delay: card.delay }}
                        whileHover={{ scale: 1.025, y: -6 }}
                        className="relative"
                      >
                        <Link
                          to={card.link}
                          className="group relative block w-full rounded-[24px] sm:rounded-[32px] bg-white text-[#111827] border border-[#ebe8e2] hover:border-[#ca8a04]/50 shadow-[0_14px_38px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_48px_rgba(0,0,0,0.12)] transition-all duration-500 overflow-hidden cursor-pointer"
                        >
                          <div className="relative flex items-center justify-between min-h-[136px] sm:min-h-[160px] p-4 sm:p-6 lg:p-7 z-10">
                            {/* Left text & icon (sits cleanly on white area without overlapping image) */}
                            <div className="flex-1 pr-2.5 sm:pr-4 z-10 max-w-[60%]">
                              <div className="flex items-start sm:items-center gap-2 sm:gap-3 mb-1.5 sm:mb-2.5">
                                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 bg-[#f4f3f0] border border-[#e7e6e2] text-[#111827]">
                                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#111827]" />
                                </div>
                                <h3 className="text-[15px] sm:text-xl lg:text-2xl font-display font-extrabold text-[#111827] uppercase tracking-tight leading-tight sm:leading-none">
                                  {card.title}
                                </h3>
                              </div>
                              <p className="text-xs sm:text-[13px] text-[#4b5563] font-normal leading-relaxed">
                                {card.description}
                              </p>
                            </div>

                            {/* Right image - crisp full color without any white overlay */}
                            <div className="absolute right-0 top-0 bottom-0 w-[38%] sm:w-[40%] overflow-hidden pointer-events-none">
                              <img
                                src={card.image}
                                alt={card.title}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                              />
                            </div>
                          </div>

                          {/* Corner glowing node dot on card */}
                          <div
                            className={`hidden lg:block absolute w-3 h-3 rounded-full bg-[#111827] shadow-[0_0_10px_rgba(17,24,39,0.35)] z-20 ${
                              card.position === "top-left"
                                ? "bottom-3 right-3"
                                : card.position === "top-right"
                                ? "bottom-3 left-3"
                                : card.position === "bottom-left"
                                ? "top-3 right-3"
                                : "top-3 left-3"
                            }`}
                          >
                            <span className="absolute inset-0 rounded-full bg-[#ca8a04] animate-ping opacity-75" />
                          </div>
                        </Link>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Central VIYANA PRODUCTIONS Hub (Desktop: pops outward from middle on scroll) */}
              <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none items-center justify-center">
                <motion.div
                  initial={{ scale: 0, opacity: 0, rotate: -25 }}
                  whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex items-center justify-center pointer-events-auto"
                >
                  <motion.div
                    animate={{
                      boxShadow: [
                        "0 15px 40px rgba(0, 0, 0, 0.22), 0 0 25px rgba(255, 255, 255, 0.15)",
                        "0 22px 55px rgba(0, 0, 0, 0.32), 0 0 35px rgba(255, 255, 255, 0.22)",
                        "0 15px 40px rgba(0, 0, 0, 0.22), 0 0 25px rgba(255, 255, 255, 0.15)",
                      ],
                    }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-36 h-36 xl:w-44 xl:h-44 rounded-full bg-[#050505] border-2 border-white/25 p-5 flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden group"
                  >
                    {/* Subtle inner radial ambient shine */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.08)_0%,transparent_75%)] pointer-events-none" />

                    {/* Original White Brand Logo */}
                    <img
                      src="/logo-white.png"
                      alt="Viyana Productions"
                      className="max-h-12 xl:max-h-14 w-auto max-w-[85%] object-contain relative z-10 group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_2px_12px_rgba(255,255,255,0.25)]"
                    />
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LATEST WORK SHOWCASE GRID (VE-WORK-GRID) */}
      <section className="relative w-full py-8 sm:py-10 lg:py-12 px-5 sm:px-8 lg:px-16 border-t border-[#e7e6e2] bg-white overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(202,138,4,0.05)_0%,transparent_70%)] pointer-events-none blur-3xl" />

        <div className="max-w-7xl mx-auto space-y-5 sm:space-y-6 relative z-10">
          {/* Section Head */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#55534e] block mb-3 font-semibold px-3 py-1 rounded-full bg-[#f7f6f3] border border-[#e7e6e2] w-fit">
                03 / SELECTED FILM ARCHIVE
              </span>
              <h2 className="section-title">
                Latest corporate, product, and <em>industrial video work.</em>
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#dfdbd2] bg-white hover:bg-[#111827] hover:border-[#111827] hover:text-white text-[#111827] font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-sm shrink-0 w-fit"
            >
              <span>VIEW ALL WORK (13)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 3-Column Work Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {[
              projects.find((p) => p.slug === "product-shoot"),
              projects.find((p) => p.slug === "podcast-production"),
              projects.find((p) => p.slug === "advertisement"),
            ]
              .filter((p): p is NonNullable<typeof p> => Boolean(p))
              .map((project, idx) => {
                const isPodcast = project.slug === "podcast-production";
                const cardCategory = isPodcast ? "PODCAST SHOOT" : project.category;
                const cardTitle = isPodcast ? "PODCAST SHOOT" : project.title;
                const cardImage = isPodcast
                  ? "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=800&auto=format&fit=crop"
                  : project.thumbnail;
                return (
              <Link
                key={project.slug}
                to={`/work/${project.slug}`}
                className={`group relative min-h-[300px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-[#e7e6e2] bg-[#141413] shadow-[0_14px_38px_rgba(0,0,0,0.09)] flex flex-col justify-end p-5 sm:p-6 transition-all duration-500 hover:border-[#ca8a04]/60 hover:shadow-[0_20px_48px_rgba(0,0,0,0.14)] ${
                  idx === 2 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <img
                  src={cardImage}
                  alt={cardTitle}
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="420"
                  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.75] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-transparent pointer-events-none" />

                {/* Card Tags & Details */}
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="bg-black/20 px-3.5 py-1 rounded-full border border-white/20 uppercase tracking-wider text-white font-semibold shadow-sm">
                      {cardCategory}
                    </span>
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-full bg-white/10 border border-white/20 text-white">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-white transition-colors uppercase tracking-tight pt-1 drop-shadow-md">
                    {cardTitle}
                  </h3>

                  <p className="text-xs font-mono uppercase tracking-wider text-[#fbf7ee]/65">
                    {project.client} • {project.year}
                  </p>

                  <div className="pt-3 flex items-center text-xs font-mono font-semibold text-white group-hover:text-white transition-colors">
                    <span>VIEW CASE STUDY</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
                );
              })}
          </div>
        </div>
      </section>

      {/* Global Interactive Video Modal for Testimonials & Showreel */}
      {activeModalVideo && (
        <VideoModal
          isOpen={!!activeModalVideo}
          onClose={() => setActiveModalVideo(null)}
          videoSrc={activeModalVideo.src}
          title={activeModalVideo.title}
          category={activeModalVideo.category}
        />
      )}

      <Footer />
    </main>
  );
}
