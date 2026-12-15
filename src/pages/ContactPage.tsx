"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MessageSquare, ArrowUpRight, Check, Copy, Loader2, AlertCircle, ChevronDown, MapPin, Clock, Mail } from "lucide-react";

const services = [
  "Commercial Ads",
  "Cinematic Content Shoot",
  "Advertisement",
  "Models Portfolio Shoots",
  "Vertical Series",
  "Web Series",
  "Short Films",
  "Film Production",
  "Graphic Design",
  "Product Shoot",
  "Influencer Shoot",
  "Studio Rental",
  "Podcast Production",
];

const emailDesks = [
  { label: "Creative", email: "creative@viyana.productions" },
  { label: "Director", email: "director@viyana.productions" },
  { label: "Production", email: "head.production@viyana.productions" },
  { label: "General", email: "info@viyana.productions" },
];

const socialChannels = [
  { name: "Instagram", handle: "@viyana.productions", href: "https://www.instagram.com/viyana.productions/reels/" },
  { name: "Facebook", handle: "Viyana Productions", href: "https://www.facebook.com/profile.php?id=61594256189978" },
  { name: "YouTube", handle: "@viyana.productions", href: "https://www.youtube.com/@viyana.productions/shorts" },
];

export default function ContactPage() {
  const [selectedService, setSelectedService] = useState("Commercial Ads");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close custom dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleEmailAction = (email: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => {
        setCopiedEmail((prev) => (prev === email ? null : prev));
      }, 2500);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      service: selectedService,
      message: formData.message,
    };

    try {
      let res: Response | null = null;
      let lastErrorMessage = "";

      // 1. Try relative endpoints in sequence (Node/Vercel -> PHP on Hostinger -> Root PHP)
      const endpointsToTry = ["/api/contact", "/api/contact.php", "/contact.php"];
      for (const endpoint of endpointsToTry) {
        if (res) break;
        try {
          const fetchRes = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
          });

          const contentType = fetchRes.headers.get("content-type") || "";
          if (!contentType.includes("application/json")) {
            // Skip HTML SPA fallback or unexecuted PHP source
            continue;
          }

          if (fetchRes.ok) {
            res = fetchRes;
            break;
          } else {
            try {
              const errData = (await fetchRes.json()) as { error?: string };
              if (errData?.error) lastErrorMessage = errData.error;
            } catch {
              // Non-JSON error response
            }
          }
        } catch {
          // Network error on this endpoint, try next
        }
      }

      // 2. If relative endpoint didn't succeed, attempt fallback to local API server on port 3001
      if (!res && typeof window !== "undefined") {
        const hostname = window.location.hostname;
        const isLocalHost =
          hostname === "localhost" ||
          hostname === "127.0.0.1" ||
          hostname.startsWith("192.168.") ||
          hostname.startsWith("10.") ||
          hostname.endsWith(".local");

        if (isLocalHost) {
          try {
            const fallbackRes = await fetch(`http://${hostname}:3001/api/contact`, {
              method: "POST",
              headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify(payload),
            });

            const fallbackType = fallbackRes.headers.get("content-type") || "";
            if (fallbackRes.ok && fallbackType.includes("application/json")) {
              res = fallbackRes;
            } else if (fallbackType.includes("application/json")) {
              try {
                const errData = (await fallbackRes.json()) as { error?: string };
                if (errData?.error) lastErrorMessage = errData.error;
              } catch {
                // Non-JSON response
              }
            }
          } catch {
            // Direct fallback error
          }
        }
      }

      if (!res) {
        throw new Error(
          lastErrorMessage || "Unable to connect to contact server right now. Please try again or reach out directly."
        );
      }

      const text = await res.text();
      let data: { success?: boolean; error?: string } = {};

      try {
        data = JSON.parse(text);
      } catch {
        if (!res.ok) {
          throw new Error("Unable to connect to contact server right now.");
        }
      }

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send message. Please reach us directly via WhatsApp or Email.");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again or reach out directly.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fbfaf8] text-[#20201e] selection:bg-[#111827] selection:text-white relative overflow-x-hidden">
      <SEO
        title="Contact Viyana Productions | Discuss Your Next Project"
        description="Contact Viyana Productions to discuss your next film, commercial ad, photoshoot, or creative project. Connect with our team to bring your ideas to life."
        keywords="contact viyana productions, video production company in bangalore, viyana productions contact number, viyana productions contact"
        ogTitle="Contact Viyana Productions | Let's Create Something Together"
        ogType="website"
        ogDescription="Have a creative project in mind? Contact Viyana Productions to discuss film production, commercial advertising, photography, and other visual storytelling services."
        ogUrl="https://viyana.productions/contact"
        ogSiteName="Viyana Productions"
        ogImage="https://viyana.productions/logo-black.png"
        twitterSite="https://twitter.com/"
        twitterTitle="Contact Viyana Productions | Start Your Creative Project with Viyana Productions"
        twitterDescription="Ready to bring your vision to life? Contact Viyana Productions to discuss your next film, commercial, photoshoot, or creative project. Let's create something extraordinary together!"
        author="Akshay"
        canonical="https://viyana.productions/contact"
        robots="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        publisher="Viyana Productions"
        ogLocale="en_US"
      />

      <Navbar />

      {/* 1. COMPACT EDITORIAL HERO */}
      <section className="pt-20 sm:pt-24 pb-5 sm:pb-8 px-4 sm:px-6 lg:px-12 border-b border-[#e7e6e2] bg-[#fbfaf8]">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end"
          >
            <div className="lg:col-span-7">
              <div className="eyebrow mb-2 sm:mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#111827]" />
                <span>Production Desk · Bengaluru &amp; Global</span>
              </div>
              <h1 className="page-title mb-2.5 sm:mb-3">
                Let&apos;s Work <em>Together.</em>
              </h1>
              <p className="text-sm sm:text-base text-[#4b5563] max-w-2xl leading-relaxed">
                Have an upcoming commercial campaign, film, or studio production? Share your project details below and our producer desk will respond promptly.
              </p>
            </div>

            {/* Clean Editorial Studio Info Tiles */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 sm:gap-3">
              <div className="rounded-xl sm:rounded-2xl bg-white border border-[#e7e6e2] p-3 sm:p-4">
                <div className="flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-sans uppercase tracking-wider text-[#6b7280] font-semibold mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#111827] shrink-0" />
                  <span>Response Time</span>
                </div>
                <p className="font-serif text-base sm:text-xl md:text-2xl text-[#111827] leading-tight">
                  Within 24 Hours
                </p>
                <span className="text-[11px] sm:text-xs font-sans text-[#6b7280] block mt-0.5">
                  Direct Producer Review
                </span>
              </div>

              <div className="rounded-xl sm:rounded-2xl bg-white border border-[#e7e6e2] p-3 sm:p-4">
                <div className="flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-sans uppercase tracking-wider text-[#6b7280] font-semibold mb-1">
                  <Clock className="w-3.5 h-3.5 text-[#111827] shrink-0" />
                  <span>Studio Hours</span>
                </div>
                <p className="font-serif text-base sm:text-xl md:text-2xl text-[#111827] leading-tight">
                  Mon – Sat
                </p>
                <span className="text-[11px] sm:text-xs font-sans text-[#6b7280] block mt-0.5">
                  09:30 AM – 09:00 PM
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PROJECT BRIEF & STUDIO LOCATION WORKSPACE */}
      <section className="py-6 sm:py-10 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

            {/* Left Column: Studio Emails, Location, Map & Socials (Order 2 on mobile, Order 1 on desktop) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="order-2 lg:order-1 lg:col-span-5 space-y-4 sm:space-y-5"
            >
              {/* Direct Studio Emails */}
              <div className="rounded-2xl bg-[#fbfaf8] border border-[#e7e6e2] p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-[#e7e6e2] pb-2.5">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#111827]" />
                    <span className="text-xs font-sans uppercase tracking-[0.14em] text-[#111827] font-semibold">
                      Direct Email Desks
                    </span>
                  </div>
                  <span className="text-[11px] font-sans text-[#6b7280]">
                    click to email or copy
                  </span>
                </div>

                <div className="space-y-2">
                  {emailDesks.map((item) => (
                    <div
                      key={item.email}
                      className="group flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-white border border-[#e7e6e2] hover:border-[#111827] transition-all"
                    >
                      <a
                        href={`mailto:${item.email}`}
                        onClick={() => handleEmailAction(item.email)}
                        className="min-w-0 flex-1 cursor-pointer"
                        title={`Click to email ${item.email} (auto-copies address)`}
                      >
                        <span className="text-[11px] font-sans uppercase tracking-wider text-[#6b7280] font-medium block leading-none mb-1">
                          {item.label}
                        </span>
                        <span className="text-xs sm:text-sm font-sans font-medium text-[#111827] group-hover:underline underline-offset-4 block truncate">
                          {item.email}
                        </span>
                      </a>

                      <div className="flex items-center gap-1 shrink-0 ml-2">
                        {copiedEmail === item.email ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#111827] text-white text-[10px] font-sans font-semibold">
                            <Check className="w-3 h-3 stroke-[2.5]" />
                            Copied
                          </span>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEmailAction(item.email);
                              }}
                              className="p-1.5 rounded-lg hover:bg-[#fbfaf8] text-[#6b7280] hover:text-[#111827] transition-colors cursor-pointer"
                              title="Copy email address"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <a
                              href={`mailto:${item.email}`}
                              onClick={() => handleEmailAction(item.email)}
                              className="p-1.5 rounded-lg hover:bg-[#fbfaf8] text-[#6b7280] hover:text-[#111827] transition-colors cursor-pointer"
                              title="Send email via default client"
                            >
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${item.email}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hidden sm:inline-flex text-[10px] font-sans font-medium uppercase px-2 py-0.5 rounded bg-[#fbfaf8] border border-[#e7e6e2] hover:border-[#111827] text-[#55534e] hover:text-[#111827] transition-colors"
                              title="Compose in Gmail Web"
                            >
                              Gmail
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Address Dossier Card */}
              <div className="rounded-2xl bg-[#fbfaf8] border border-[#e7e6e2] p-4 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#111827]" />
                    <span className="text-xs font-sans uppercase tracking-[0.14em] text-[#55534e] font-semibold">
                      Bengaluru Studio
                    </span>
                  </div>
                  {copiedAddress ? (
                    <span className="text-xs font-sans text-[#111827] font-semibold">
                      Copied!
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
                          navigator.clipboard.writeText(
                            "4th Floor, Gopalan Workspace, Kathriguppe Main Rd, 3rd Phase, Banashankari 3rd Stage, Banashankari, Bengaluru, Karnataka 560085"
                          );
                          setCopiedAddress(true);
                          setTimeout(() => setCopiedAddress(false), 2000);
                        }
                      }}
                      className="inline-flex items-center gap-1 text-xs font-sans font-medium text-[#6b7280] hover:text-[#111827] cursor-pointer"
                      title="Copy Studio Address"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy address</span>
                    </button>
                  )}
                </div>

                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#111827] mb-1.5">
                    Viyana <em>Productions.</em>
                  </h2>
                  <p className="text-sm text-[#4b5563] leading-relaxed">
                    4th Floor, Gopalan Workspace, Kathriguppe Main Rd, 3rd Phase, Banashankari 3rd Stage, Bengaluru, Karnataka 560085
                  </p>
                </div>

                <div className="pt-3 border-t border-[#e7e6e2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs font-sans text-[#55534e] font-medium">
                    Mon – Sat · 9:30 AM – 9:00 PM
                  </span>
                  <a
                    href="https://www.google.com/maps?cid=13843918391266491417&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF&hl=en&gl=IN&source=embed"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-4 rounded-full bg-white hover:bg-[#111827] text-[#111827] hover:text-white border border-[#d6d4ce] hover:border-[#111827] text-xs font-sans font-semibold transition-all inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Clean Studio Map */}
              <div className="relative w-full h-[220px] sm:h-[250px] rounded-2xl overflow-hidden border border-[#e7e6e2] bg-[#fbfaf8]">
                <iframe
                  title="Viyana Productions Studio Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.7104147210457!2d77.54835817484063!3d12.926324587384869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3fa67d6a9eef%3A0xc01f7a6dbaefbc19!2sViyana%20Productions!5e0!3m2!1sen!2sin!4v1790415624332!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="w-full h-full grayscale-[35%] hover:grayscale-0 transition-all duration-700"
                />
              </div>

              {/* Studio Social Channels */}
              <div className="rounded-2xl border border-[#e7e6e2] bg-[#fbfaf8] p-4 sm:p-5 space-y-3">
                <span className="text-xs font-sans uppercase tracking-[0.14em] text-[#111827] font-semibold block">
                  Follow Our Reels &amp; Work
                </span>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  {socialChannels.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-2 sm:p-3 rounded-xl bg-white hover:bg-[#111827] text-[#111827] hover:text-white border border-[#e7e6e2] hover:border-[#111827] transition-all flex flex-col items-start gap-0.5 min-w-0"
                    >
                      <div className="flex items-center justify-between w-full gap-1">
                        <span className="text-[11px] sm:text-xs font-sans font-semibold truncate">
                          {s.name}
                        </span>
                        <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-60 group-hover:opacity-100 shrink-0" />
                      </div>
                      <span className="hidden sm:block text-[11px] font-sans text-[#6b7280] group-hover:text-white/75 truncate w-full">
                        {s.handle}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column: Clean Editorial Project Brief Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="order-1 lg:order-2 lg:col-span-7 bg-white text-[#111827] rounded-3xl border border-[#e7e6e2] shadow-[0_20px_50px_rgba(17,24,39,0.06)] relative overflow-hidden"
            >
              {/* Clean Editorial Form Header */}
              <div className="px-5 sm:px-8 py-5 bg-[#fbfaf8] border-b border-[#e7e6e2] flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#111827]" />
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#55534e] font-semibold">
                      Studio Project Brief
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#111827] leading-none">
                    Tell Us About Your <em>Project.</em>
                  </h2>
                </div>
                <span className="hidden sm:inline-flex text-[11px] font-mono uppercase tracking-wider font-medium px-3 py-1 rounded-full bg-white border border-[#e7e6e2] text-[#55534e] shrink-0">
                  Direct Producer Desk
                </span>
              </div>

              <div className="p-5 sm:p-8 relative">
                {submitted ? (
                  <div className="py-10 sm:py-12 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#111827] text-white flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#55534e] font-semibold block">
                      Brief Received
                    </span>
                    <h3 className="font-serif text-3xl text-[#111827]">
                      Message Sent<em>!</em>
                    </h3>
                    <p className="text-sm text-[#4b5563] max-w-md mx-auto leading-relaxed">
                      Thank you, {formData.name || "there"}. We have received your project brief for{" "}
                      <span className="font-semibold text-[#111827]">{selectedService}</span> and will get back to you within 24 hours.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({ name: "", email: "", phone: "", message: "" });
                          setErrorMessage(null);
                        }}
                        className="px-7 py-3 rounded-full bg-[#111827] hover:bg-black active:scale-95 text-white text-xs font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer"
                      >
                        Send Another Brief
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Step 01: Service Discipline */}
                    <div className="space-y-3 relative" ref={dropdownRef}>
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#111827] font-semibold flex items-center gap-2">
                          <span className="text-[#78746d]">01</span>
                          <span>Production Service *</span>
                        </label>
                        <span className="text-[11px] font-mono text-[#78746d] hidden sm:inline">
                          {services.length} disciplines
                        </span>
                      </div>
                      <input type="hidden" name="service" value={selectedService} />

                      {/* Quick Select Popular Chips */}
                      <div className="flex flex-wrap gap-1.5">
                        {["Commercial Ads", "Product Shoot", "Models Portfolio Shoots", "Podcast Production", "Studio Rental"].map(
                          (quick) => {
                            const active = selectedService === quick;
                            return (
                              <button
                                key={quick}
                                type="button"
                                onClick={() => {
                                  setSelectedService(quick);
                                  setIsDropdownOpen(false);
                                }}
                                className={`px-3 py-1.5 rounded-full text-xs font-sans font-medium border transition-all cursor-pointer ${
                                  active
                                    ? "bg-[#111827] text-white border-[#111827] shadow-xs"
                                    : "bg-[#fbfaf8] text-[#55534e] border-[#e7e6e2] hover:border-[#111827] hover:text-[#111827]"
                                }`}
                              >
                                {quick}
                              </button>
                            );
                          }
                        )}
                      </div>

                      {/* Dropdown Trigger Button */}
                      <button
                        type="button"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className={`w-full bg-[#fbfaf8] hover:bg-white border rounded-2xl px-4 py-3.5 text-sm font-sans text-left flex items-center justify-between transition-all cursor-pointer font-medium ${
                          isDropdownOpen
                            ? "border-[#111827] bg-white ring-2 ring-[#111827]/10"
                            : "border-[#e7e6e2]"
                        }`}
                        aria-haspopup="listbox"
                        aria-expanded={isDropdownOpen}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <span className="text-xs font-mono text-[#78746d] font-semibold shrink-0">
                            {String(services.indexOf(selectedService) + 1).padStart(2, "0")}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#111827] shrink-0" />
                          <span className="text-[#111827] truncate font-semibold">
                            {selectedService}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 stroke-[2] text-[#55534e] transition-transform duration-200 shrink-0 ${
                            isDropdownOpen ? "rotate-180 text-[#111827]" : ""
                          }`}
                        />
                      </button>

                      {/* Animated Dropdown Menu */}
                      <AnimatePresence>
                        {isDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.98 }}
                            transition={{ duration: 0.16, ease: "easeOut" }}
                            data-lenis-prevent
                            className="absolute top-full left-0 right-0 mt-2 z-50 bg-white border border-[#e7e6e2] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] overflow-hidden overscroll-contain"
                          >
                            <div className="p-1.5 max-h-60 overflow-y-auto no-scrollbar space-y-1">
                              {services.map((service, index) => {
                                const isSelected = service === selectedService;
                                return (
                                  <button
                                    key={service}
                                    type="button"
                                    onClick={() => {
                                      setSelectedService(service);
                                      setIsDropdownOpen(false);
                                    }}
                                    className={`w-full px-3.5 py-2.5 rounded-xl text-left text-sm font-sans flex items-center justify-between transition-colors cursor-pointer ${
                                      isSelected
                                        ? "bg-[#111827] text-white font-semibold"
                                        : "text-[#374151] hover:bg-[#fbfaf8] hover:text-[#111827] font-medium"
                                    }`}
                                    role="option"
                                    aria-selected={isSelected}
                                  >
                                    <div className="flex items-center gap-2.5 truncate">
                                      <span
                                        className={`text-xs font-mono shrink-0 ${
                                          isSelected ? "text-white/65" : "text-[#9ca3af]"
                                        }`}
                                      >
                                        {String(index + 1).padStart(2, "0")}
                                      </span>
                                      <span
                                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                          isSelected ? "bg-white" : "bg-[#d6d4ce]"
                                        }`}
                                      />
                                      <span className="truncate">{service}</span>
                                    </div>

                                    {isSelected && (
                                      <Check className="w-3.5 h-3.5 stroke-[2.5] text-white shrink-0 ml-2" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Step 02: Contact Details (Clean Framed Boxes, Zero Placeholders) */}
                    <div className="space-y-3 pt-4 border-t border-[#e7e6e2]">
                      <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#111827] font-semibold flex items-center gap-2">
                        <span className="text-[#78746d]">02</span>
                        <span>Contact Details</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className="block rounded-2xl bg-[#fbfaf8] border border-[#e7e6e2] focus-within:bg-white focus-within:border-[#111827] focus-within:ring-2 focus-within:ring-[#111827]/10 px-4 py-2.5 transition-all cursor-text">
                          <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-[#6b7280] font-semibold mb-1">
                            Your Name *
                          </span>
                          <input
                            type="text"
                            name="name"
                            required
                            disabled={isSubmitting}
                            value={formData.name}
                            onChange={(e) => {
                              setFormData({ ...formData, name: e.target.value });
                              if (errorMessage) setErrorMessage(null);
                            }}
                            className="w-full bg-transparent text-base sm:text-sm font-sans font-medium text-[#111827] focus:outline-none disabled:opacity-50"
                          />
                        </label>

                        <label className="block rounded-2xl bg-[#fbfaf8] border border-[#e7e6e2] focus-within:bg-white focus-within:border-[#111827] focus-within:ring-2 focus-within:ring-[#111827]/10 px-4 py-2.5 transition-all cursor-text">
                          <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-[#6b7280] font-semibold mb-1">
                            Your Email *
                          </span>
                          <input
                            type="email"
                            name="email"
                            required
                            disabled={isSubmitting}
                            value={formData.email}
                            onChange={(e) => {
                              setFormData({ ...formData, email: e.target.value });
                              if (errorMessage) setErrorMessage(null);
                            }}
                            className="w-full bg-transparent text-base sm:text-sm font-sans font-medium text-[#111827] focus:outline-none disabled:opacity-50"
                          />
                        </label>
                      </div>

                      <label className="block rounded-2xl bg-[#fbfaf8] border border-[#e7e6e2] focus-within:bg-white focus-within:border-[#111827] focus-within:ring-2 focus-within:ring-[#111827]/10 px-4 py-2.5 transition-all cursor-text">
                        <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-[#6b7280] font-semibold mb-1">
                          Phone Number *
                        </span>
                        <input
                          type="tel"
                          name="phone"
                          required
                          disabled={isSubmitting}
                          value={formData.phone}
                          onChange={(e) => {
                            setFormData({ ...formData, phone: e.target.value });
                            if (errorMessage) setErrorMessage(null);
                          }}
                          className="w-full bg-transparent text-base sm:text-sm font-sans font-medium text-[#111827] focus:outline-none disabled:opacity-50"
                        />
                      </label>
                    </div>

                    {/* Step 03: Brief Message (Zero Placeholder) */}
                    <div className="space-y-3 pt-4 border-t border-[#e7e6e2]">
                      <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#111827] font-semibold flex items-center gap-2">
                        <span className="text-[#78746d]">03</span>
                        <span>Project Brief</span>
                      </div>

                      <label className="block rounded-2xl bg-[#fbfaf8] border border-[#e7e6e2] focus-within:bg-white focus-within:border-[#111827] focus-within:ring-2 focus-within:ring-[#111827]/10 px-4 py-3 transition-all cursor-text">
                        <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-[#6b7280] font-semibold mb-1.5">
                          Project Scope, Deliverables &amp; Timeline *
                        </span>
                        <textarea
                          name="message"
                          required
                          rows={4}
                          disabled={isSubmitting}
                          value={formData.message}
                          onChange={(e) => {
                            setFormData({ ...formData, message: e.target.value });
                            if (errorMessage) setErrorMessage(null);
                          }}
                          className="w-full bg-transparent text-base sm:text-sm font-sans font-medium text-[#111827] focus:outline-none resize-none leading-relaxed disabled:opacity-50"
                        />
                      </label>
                    </div>

                    {/* Error Alert if any */}
                    {errorMessage && (
                      <div className="p-4 rounded-2xl bg-[#fbfaf8] border border-[#111827] text-[#111827] text-xs sm:text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <AlertCircle className="w-4 h-4 text-[#111827] shrink-0 mt-0.5" />
                          <div className="space-y-0.5">
                            <p className="font-semibold text-[#111827]">{errorMessage}</p>
                            <p className="text-xs text-[#55534e]">
                              You can also reach our team immediately on WhatsApp:
                            </p>
                          </div>
                        </div>
                        <a
                          href={`https://wa.me/919187233615?text=${encodeURIComponent(
                            `Hello Viyana Productions,\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${selectedService}\n\nProject Brief:\n${formData.message}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 w-full sm:w-auto justify-center px-4 py-2 rounded-full bg-[#111827] hover:bg-black text-white font-sans text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          Send via WhatsApp →
                        </a>
                      </div>
                    )}

                    {/* Submit Footer */}
                    <div className="pt-2 flex flex-col-reverse sm:flex-row justify-between items-center gap-3">
                      <span className="text-xs text-[#6b7280] font-sans text-center sm:text-left">
                        Direct delivery to our production desk.
                      </span>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#111827] text-white text-xs font-mono uppercase tracking-wider font-semibold hover:bg-black active:scale-95 transition-all cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-white" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <span>Send Project Brief →</span>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
