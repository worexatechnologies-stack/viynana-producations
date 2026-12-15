"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import {
  Volume2,
  VolumeX,
  ArrowUpRight,
  MapPin,
  CheckCircle2,
  Film,
  Compass,
  FileText,
  Video,
  SlidersHorizontal,
} from "lucide-react";

const disciplines = [
  {
    num: "01",
    slug: "commercial-ads",
    title: "Advertising & Creative Strategy",
    tagline: "Ideas built to move brands forward.",
    desc: "Advertising concepts and creative strategies that align brand objectives with compelling multi-channel storytelling.",
    deliverables: [
      "Commercial Scriptwriting",
      "Campaign Strategy & Art Direction",
      "Digital & Performance Creative",
      "Integrated Rollout Plans",
    ],
  },
  {
    num: "02",
    slug: "cinematic-content-shoot",
    title: "Film & Video Production",
    tagline: "Stories brought to life, frame by frame.",
    desc: "Commercials, brand films, and documentaries crafted with cinema-grade cinematography, sound, and finishing.",
    deliverables: [
      "TVCs & Digital Commercials",
      "Brand & Corporate Films",
      "4K Cinematography & Direction",
      "Editing & Colour Grading",
    ],
  },
  {
    num: "03",
    slug: "graphic-design-and-visual-identity",
    title: "Graphic & Visual Design",
    tagline: "Identities built to be remembered.",
    desc: "Cohesive visual systems that bring clarity and character across brand identity, packaging, print, and social platforms.",
    deliverables: [
      "Logo & Brand Identity Systems",
      "Editorial & Typography Design",
      "Packaging & Print Collateral",
      "Campaign Visual Guidelines",
    ],
  },
  {
    num: "04",
    slug: "product-shoot",
    title: "Product Shoot",
    tagline: "Tactile photos and product films.",
    desc: "Macro studio lighting, e-commerce imagery, and motion reels built to showcase texture, craft, and conversion value.",
    deliverables: [
      "Studio & E-commerce Stills",
      "Lifestyle Product Sets",
      "High-Speed Motion & Reels",
      "Packaging Hero Shots",
    ],
  },
  {
    num: "05",
    slug: "influencer-shoot",
    title: "Influencer & Model Shoot",
    tagline: "Portraits & vertical reels for creators.",
    desc: "Editorial lookbooks, model portfolios, and high-retention 9:16 brand collaborations shaped for modern audiences.",
    deliverables: [
      "Editorial Model Portfolios",
      "9:16 Creator & Brand Reels",
      "Lookbook Photography",
      "Short-Form Social Campaigns",
    ],
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discover & Define",
    subtitle: "Start with understanding",
    desc: "We align on your brand, audience, and commercial objectives before shaping a focused creative direction.",
    deliverables: ["Brand Research", "Creative Brief"],
    icon: Compass,
  },
  {
    step: "02",
    title: "Concept & Script",
    subtitle: "Turn strategy into story",
    desc: "We craft treatments, scripts, storyboards, and visual references so every frame serves a clear purpose.",
    deliverables: ["Scripts & Storyboards", "Director's Deck"],
    icon: FileText,
  },
  {
    step: "03",
    title: "Direct & Produce",
    subtitle: "Bring the vision to life",
    desc: "Our directors, cinematographers, and crew execute on set with calibrated lighting and cinema camera packages.",
    deliverables: ["4K ARRI & RED", "On-Set Direction"],
    icon: Video,
  },
  {
    step: "04",
    title: "Post & Delivery",
    subtitle: "Refine every detail",
    desc: "Editing, colour grading, sound design, and mastering tailored for broadcast, theatre, and digital platforms.",
    deliverables: ["Colour & Sound", "Multi-Platform Masters"],
    icon: SlidersHorizontal,
  },
];

const studioFacts = [
  { label: "Studio Model", value: "Agency & 4K Cinema House" },
  { label: "Headquarters", value: "Bangalore, India" },
  { label: "Production Pipeline", value: "ARRI & RED 4K Systems" },
  { label: "Core Output", value: "TVCs, Ads & Brand Films" },
];

export default function AboutPage() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;
    video.play().catch(() => {});

    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else if (!video.paused) {
            video.pause();
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleAudio = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <main className="about-cinematic min-h-screen bg-[#fbfaf8] text-[#20201e] selection:bg-[#111827] selection:text-white relative overflow-x-hidden">
      <SEO
        title="About Viyana Productions | Our Story and Creative Vision"
        description="Learn about Viyana Productions, our creative vision, and our approach to filmmaking, commercial advertising, cinematic storytelling, and professional video production."
        keywords="about viyana productions, creative production agency in bangalore, creative production agency, creative production studio in bangalore, film production company in bangalore, brand film production agency"
        ogTitle="About Viyana Productions | Our Story, Vision and Creativity"
        ogType="website"
        ogDescription="Discover the story behind about Viyana Productions. Learn about our creative approach, passion for visual storytelling, and commitment to producing compelling cinematic content."
        ogUrl="https://viyana.productions/about"
        ogSiteName="Viyana Productions"
        ogImage="https://viyana.productions/logo-black.png"
        twitterSite="https://twitter.com/"
        twitterTitle="About Viyana Productions services in Bangalore | Our Creative Journey"
        twitterDescription="Viyana Productions transforms ideas and brands into captivating stories through creative commercial advertising and visual storytelling that engage and inspire audiences. Discover the magic with us!"
        author="Akshay"
        canonical="https://viyana.productions/about"
        robots="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        publisher="Viyana Productions"
        ogLocale="en_US"
      />

      <Navbar />

      {/* 1. CLEAN EDITORIAL HERO */}
      <section className="pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-12 bg-[#fbfaf8] border-b border-[#e7e6e2]">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="eyebrow">
                <span className="eyebrow-bullet" />
                <span>About Viyana · Bangalore, India</span>
              </div>

              <h1 className="page-title">
                Where sharp strategy meets{" "}
                <em>
                  cinema-grade craft.
                </em>
              </h1>

              <blockquote className="pl-4 border-l-2 border-[#ca8a04] text-base sm:text-lg text-[#111827] font-medium leading-snug">
                &ldquo;We exist to make brands impossible to ignore.&rdquo;
              </blockquote>

              <p className="text-sm sm:text-base text-[#55534e] leading-relaxed max-w-xl">
                Traditional agency models split strategy, film production, and visual design across disconnected vendors. At Viyana Productions, we unite brand positioning, commercial filmmaking, and post-production under one calm, collaborative roof in Bangalore.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#111827] hover:bg-[#1f2937] text-white text-xs font-mono uppercase tracking-wider font-semibold transition-all active:scale-95"
                >
                  <span>Start A Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/showreel"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#f4f3f0] border border-[#d6d4ce] text-[#111827] text-xs font-mono uppercase tracking-wider font-semibold transition-all active:scale-95"
                >
                  <Film className="w-4 h-4 text-[#ca8a04]" />
                  <span>Watch Showreel</span>
                </Link>
              </div>
            </div>

            {/* Right Video Frame */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#e7e6e2] bg-[#141413] shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <video
                    ref={videoRef}
                    src="/showreel-1080p-fast.mp4"
                    poster="/images/video-thumbs/thumb-showreel-1080p.jpg"
                    preload="metadata"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="w-full h-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={toggleAudio}
                    aria-label={isMuted ? "Unmute reel audio" : "Mute reel audio"}
                    title={isMuted ? "Click to unmute" : "Click to mute"}
                    className="absolute bottom-4 right-4 z-20 p-2.5 rounded-full bg-black/65 hover:bg-black text-white border border-white/20 backdrop-blur-md transition-all cursor-pointer active:scale-95"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-white/90" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-amber-400" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Clean Hairline Studio Facts Strip */}
          <div className="mt-12 sm:mt-16 pt-8 border-t border-[#e7e6e2] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {studioFacts.map((fact) => (
              <div key={fact.label}>
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#78746d] block mb-1">
                  {fact.label}
                </span>
                <span className="text-sm sm:text-base font-medium text-[#111827]">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FIVE DISCIPLINES (CLEAN STATIC ARCHITECTURAL GRID) */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-12 bg-white border-b border-[#e7e6e2]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="space-y-3 max-w-2xl">
              <div className="eyebrow">
                <span className="eyebrow-bullet" />
                <span>Core Disciplines</span>
              </div>
              <h2 className="section-title">
                Five pillars of <em>creative craft.</em>
              </h2>
            </div>
            <p className="section-note max-w-md">
              We unite advertising strategy, film production, and visual design into focused work built to connect and convert.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {disciplines.map((item, idx) => (
              <Link
                key={item.num}
                to={`/work/${item.slug}`}
                className={`group p-6 sm:p-8 rounded-2xl bg-[#fbfaf8] border border-[#e7e6e2] hover:border-[#111827] hover:bg-white transition-all duration-300 flex flex-col justify-between gap-6 ${
                  idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#78746d] tracking-wider">
                      {item.num}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#9ca3af] group-hover:text-[#111827] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl text-[#111827] leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#8b6f38] mt-1 font-medium">
                      {item.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-[#55534e] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <ul className="pt-4 border-t border-[#e7e6e2] space-y-1.5">
                  {item.deliverables.map((deliv) => (
                    <li
                      key={deliv}
                      className="text-xs text-[#4b5563] flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#ca8a04] shrink-0" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CLEAN 4-STEP CREATIVE PROCESS */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-12 bg-[#fbfaf8] border-b border-[#e7e6e2]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="space-y-3 max-w-2xl">
              <div className="eyebrow">
                <span className="eyebrow-bullet" />
                <span>How We Work</span>
              </div>
              <h2 className="section-title">
                From first idea to <em>final frame.</em>
              </h2>
            </div>
            <p className="section-note max-w-sm">
              Four clear phases designed to carry every project from research to final master cleanly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="p-6 sm:p-7 rounded-2xl bg-white border border-[#e7e6e2] flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#ca8a04] font-semibold">
                        {step.step}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-[#fbfaf8] border border-[#e7e6e2] flex items-center justify-center text-[#111827]">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium text-[#111827] tracking-tight">
                        {step.title}
                      </h3>
                      <p className="text-xs text-[#78746d] mt-0.5">
                        {step.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-[#55534e] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#efede8] flex flex-wrap gap-1.5">
                    {step.deliverables.map((deliv) => (
                      <span
                        key={deliv}
                        className="text-[11px] text-[#4b5563] bg-[#fbfaf8] border border-[#e7e6e2] px-2.5 py-1 rounded-full"
                      >
                        {deliv}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CLEAN STUDIO LOCATION */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-12 bg-white border-b border-[#e7e6e2]">
        <div className="container mx-auto max-w-6xl">
          <div className="p-5 sm:p-10 lg:p-12 rounded-3xl bg-[#fbfaf8] border border-[#e7e6e2] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="eyebrow">
                <MapPin className="w-3.5 h-3.5 text-[#ca8a04]" />
                <span>Studio Headquarters</span>
              </div>

              <h2 className="section-title">
                Based in Bangalore, <em>India.</em>
              </h2>

              <p className="text-sm sm:text-base text-[#55534e] leading-relaxed max-w-xl">
                Located at{" "}
                <a
                  href="https://www.google.com/maps?cid=13843918391266491417&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF&hl=en&gl=IN&source=embed"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111827] underline underline-offset-4 decoration-[#d6d4ce] hover:decoration-[#111827] transition-colors font-medium"
                  title="Open in Google Maps"
                >
                  4th Floor, Gopalan Workspace, Kathriguppe Main Rd, 3rd Phase, Banashankari 3rd Stage, Bengaluru, Karnataka 560085 ↗
                </a>{" "}
                — our central hub for creative development, editing, sound design, and client reviews.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 sm:gap-6 text-xs text-[#4b5563]">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#ca8a04] shrink-0" />
                  <span>Client Previews &amp; Consultations</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#ca8a04] shrink-0" />
                  <span>Cinema Post-Production Suites</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#111827] hover:bg-[#1f2937] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all active:scale-95"
              >
                <span>Initiate A Brief</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/919187233615?text=Hello%20Viyana%20Productions,%20I'd%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#f4f3f0] text-[#111827] border border-[#d6d4ce] font-mono text-xs uppercase tracking-wider font-semibold transition-all active:scale-95"
              >
                <span>WhatsApp Producer Desk ↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQS */}
      <FaqSection bgClass="bg-[#fbfaf8] border-b border-[#e7e6e2]" />

      {/* 6. MINIMAL BOTTOM CTA */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-12 bg-white text-center">
        <div className="container mx-auto max-w-3xl space-y-5">
          <div className="eyebrow justify-center">
            <span className="eyebrow-bullet" />
            <span>Work With Us</span>
          </div>

          <h2 className="section-title">
            Have a project <em>in mind?</em>
          </h2>

          <p className="section-note max-w-md mx-auto">
            Let&apos;s craft a campaign, commercial film, or visual story that stays with your audience.
          </p>

          <div className="pt-3 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#111827] hover:bg-[#1f2937] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all active:scale-95"
            >
              <span>Start A Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-[#f4f3f0] border border-[#d6d4ce] text-[#111827] font-mono text-xs uppercase tracking-wider font-semibold transition-all active:scale-95"
            >
              <span>Explore Our Work</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
