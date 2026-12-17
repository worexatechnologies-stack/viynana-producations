import React, { useState, useEffect } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowUpRight,
  Camera,
  Film,
  Phone,
  Mail,
  MapPin,
  Check,
  Copy,
  ArrowRight,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PodcastEmbedsSection from "@/components/PodcastEmbedsSection";
import SEO from "@/components/SEO";
import { projects, Project } from "@/data/projects";

interface CinemaFilmItem {
  id: string;
  title: string;
  tag: string;
  category: string;
  src?: string;
  youtubeId?: string;
  poster: string;
  badge: string;
  description: string;
  isLandscape?: boolean;
}

export interface CinemaStillItem {
  id: string;
  title: string;
  category: string;
  tag: string;
  image: string;
  alt: string;
  description: string;
}

const EMPTY_MEDIA_WORK_SLUGS = new Set([
  "cinematic-content-shoot",
  "vertical-series",
  "feature-film-production",
  "influencer-shoot",
]);

const EMPTY_FILMS_WORK_SLUGS = new Set([
  "web-series",
  "graphic-design-and-visual-identity",
]);

const EMPTY_STILLS_WORK_SLUGS = new Set(["podcast-production", "commercial-ads"]);

const VIDEO_POSTER_MAP: Record<string, string> = {
  "/showreel-hero-4k.mp4": "/images/video-thumbs/thumb-showreel-hero.jpg",
  "/showreel-video-4k-h264.mp4": "/images/video-thumbs/thumb-showreel-4k-h264.jpg",
  "/showreel-4k-web.mp4": "/images/video-thumbs/thumb-showreel-4k-web.jpg",
  "/showreel-1080p-fast.mp4": "/images/video-thumbs/thumb-showreel-1080p.jpg",
  "/showreel-master.mp4": "/images/video-thumbs/thumb-showreel-master.jpg",
  "/viyana-ganesha.mp4": "/images/video-thumbs/thumb-ganesha.jpg",
  "/viyana-production-final-video.mp4": "/images/influencer-thumbs/inf-production.jpg",
  "/viyana-commercial-reel.mp4": "/images/influencer-thumbs/inf-commercial.jpg",
  "/final-output.mp4": "/images/influencer-thumbs/inf-final-output.jpg",
  "/final-render-video-volpue.mp4": "/images/influencer-thumbs/inf-volpue.jpg",
  "/2.mp4": "/images/influencer-thumbs/inf-runway.jpg",
  "/videos/ROHITH AD-compressed.mp4": "/images/advertisement/thumb-rohith-ad.jpg",
  "/videos/MAIN VIDEO (1).mp4": "/images/commercial-ads/thumb-main-video.jpg",
  "/videos/17.mp4": "/images/commercial-ads/thumb-17.jpg",
  "/videos/18.mp4": "/images/commercial-ads/thumb-18.jpg",
  "/videos/product-viyana-commercial-reel.mp4": "/images/product-shoot/thumbs/thumb-viyana-commercial.jpg",
  "/videos/TRANSITION OUTPUT.mp4": "/images/model-shoot/thumbs/thumb-transition-output.jpg",
};

function getProjectCinemaFilms(project: Project): CinemaFilmItem[] {
  if (EMPTY_MEDIA_WORK_SLUGS.has(project.slug) || EMPTY_FILMS_WORK_SLUGS.has(project.slug)) {
    return [];
  }

  const defaultPoster = project.thumbnail || (project.gallery && project.gallery[0]) || "/images/hero-poster.jpg";

  if (project.slug === "commercial-ads") {
    return [
      {
        id: "commercial-gopalan-main",
        title: "Gopalan Workspace — The Next Stop Commercial Film",
        tag: "Brand Commercial",
        category: "Commercial Ads",
        src: "/videos/MAIN VIDEO (1).mp4",
        poster: "/images/commercial-ads/thumb-main-video.jpg",
        badge: "01 / 4K Master Film",
        isLandscape: true,
        description:
          "4K widescreen commercial film showcasing Bengaluru connectivity and executive workspace lifestyle for Gopalan Workspace.",
      },
      {
        id: "commercial-gopalan-17",
        title: "Gopalan Workspace — Reception & Brand Identity Film",
        tag: "Commercial Reel",
        category: "Commercial Ads",
        src: "/videos/17.mp4",
        poster: "/images/commercial-ads/thumb-17.jpg",
        badge: "02 / Studio Reveal",
        description:
          "Sleek architectural reception reveal and ambient architectural lighting crafted for digital brand campaigns.",
      },
      {
        id: "commercial-gopalan-18",
        title: "Gopalan Workspace — Interior Space Showcase",
        tag: "Commercial Reel",
        category: "Commercial Ads",
        src: "/videos/18.mp4",
        poster: "/images/commercial-ads/thumb-18.jpg",
        badge: "03 / Interior Walkthrough",
        description:
          "Dynamic 4K walkthrough highlighting modern coworking suites, collaborative bays, and architectural warmth.",
      },
    ];
  }

  if (project.slug === "product-shoot") {
    return [
      {
        id: "product-makeup-reel",
        title: "Luxury Cosmetics & Beauty Editorial Commercial",
        tag: "Beauty & Cosmetics",
        category: "Cosmetics",
        src: "/videos/makeup reel.mp4",
        poster: "/images/product-shoot/thumbs/thumb-makeup-reel.jpg",
        badge: "01 / Beauty Film",
        description:
          "High-definition beauty and cosmetic commercial featuring tactile texture shots, studio rim lighting, and sleek brand pacing.",
      },
      {
        id: "product-gifting-reel",
        title: "Curated Luxury Gifting & Packaging Showcase",
        tag: "Gifting Campaign",
        category: "Packaging & Gifts",
        src: "/videos/gifting.mp4",
        poster: "/images/product-shoot/thumbs/thumb-gifting.jpg",
        badge: "02 / Gifting Film",
        description:
          "Warm studio illumination and unboxing storytelling highlighting curated luxury gift sets, ribbons, and tactile product finishes.",
      },
      {
        id: "product-model-campaign",
        title: "Lifestyle Product & Model Campaign Motion",
        tag: "Lifestyle Film",
        category: "Commercial Ads",
        src: "/videos/model 5.mp4",
        poster: "/images/product-shoot/thumbs/thumb-model-5.jpg",
        badge: "03 / Campaign Reel",
        description:
          "Seamless integration of talent and flagship product showcasing real-world styling, natural light transitions, and editorial motion.",
      },
      {
        id: "product-studio-showcase",
        title: "Signature Studio Product Cinema Master",
        tag: "Product Cinema",
        category: "Studio Motion",
        src: "/videos/444 (1).mp4",
        poster: "/images/product-shoot/thumbs/thumb-444.jpg",
        badge: "04 / Studio Master",
        description:
          "Precision camera movement, crisp silhouette reflections, and dynamic studio framing engineered for high-converting digital ads.",
      },
      {
        id: "jewellery-bts",
        title: "Behind The Scenes — Luxury Jewellery Production Breakdown",
        tag: "BTS Studio Breakdown",
        category: "Fine Jewellery",
        src: "/videos/product-jewellery-behind-the-scenes.mp4",
        poster: "/images/product-shoot/thumbs/thumb-jewellery-bts.jpg",
        badge: "05 / BTS Reel",
        description:
          "Exclusive BTS breakdown showing paper-tear styling, precision directional lighting, and mannequin hand composition in Bangalore.",
      },
      {
        id: "jewellery-oole",
        title: "Oole Style Everyday — Fine Jewellery Commercial Reel",
        tag: "Commercial Film",
        category: "Fine Jewellery",
        src: "/videos/product-jewellery-oole-commercial.mp4",
        poster: "/images/product-shoot/thumbs/thumb-jewellery-oole.jpg",
        badge: "06 / Fine Jewellery",
        description:
          "Artisanal gold metallurgy, egg nest conceptual still life, and luxury ring details engineered for social conversion.",
      },
      {
        id: "chopping-board",
        title: "Precision Craft & Kitchenware — Chopping Board Commercial",
        tag: "Kitchenware Film",
        category: "Commercial Ads",
        src: "/videos/product-chopping-board.mp4",
        poster: "/images/product-shoot/thumbs/thumb-chopping-board.jpg",
        badge: "07 / Tactile Kitchenware",
        description:
          "Dynamic studio lighting, organic wood grain textures, and tactile commercial pacing for premium cookware.",
      },
      {
        id: "product-heritage-bangle-reel",
        title: "Antique Temple Jewellery — Gold Bangle Commercial",
        tag: "Heritage Jewellery",
        category: "Fine Jewellery",
        src: "/videos/product-viyana-commercial-reel.mp4",
        poster: "/images/product-shoot/thumbs/thumb-viyana-commercial.jpg",
        badge: "08 / Heritage Jewellery",
        description:
          "Warm golden rim lighting and macro jewellery cinematography highlighting handcrafted temple gold bangles on carved heritage surfaces.",
      },
    ];
  }

  if (project.slug === "influencer-shoot") {
    return [
      {
        id: "influencer-master",
        title: "Featured Influencer Film · 4K Edition",
        tag: "Creator Showcase",
        category: "Influencer Shoot",
        src: "/final-output.mp4",
        poster: "/images/influencer-thumbs/inf-final-output.jpg",
        badge: "01 / Featured Reel",
        description:
          "High-retention 9:16 vertical cuts and cinematic 4K creator storytelling engineered to capture attention on Instagram feeds.",
      },
      {
        id: "influencer-render",
        title: "Influencer Lifestyle Editorial Motion Master",
        tag: "Lifestyle Motion",
        category: "Influencer Shoot",
        src: "/final-render-video-volpue.mp4",
        poster: "/images/influencer-thumbs/inf-volpue.jpg",
        badge: "02 / Creator Cinema",
        description:
          "Trend-conscious color grading and visual rhythm engineered to captivate social feeds and maximize audience retention.",
      },
      {
        id: "influencer-commercial-reel",
        title: "Model & Brand Fashion Reel",
        tag: "Fashion Reel",
        category: "Influencer Shoot",
        src: "/viyana-commercial-reel.mp4",
        poster: "/images/influencer-thumbs/inf-commercial.jpg",
        badge: "03 / Brand Collab",
        description:
          "Dynamic model movement and sculpted lighting for viral creator content and brand campaigns.",
      },
      {
        id: "influencer-production-final",
        title: "Style Motion & High-Fashion Aesthetics Cut",
        tag: "Viral Style",
        category: "Influencer Shoot",
        src: "/viyana-production-final-video.mp4",
        poster: "/images/influencer-thumbs/inf-production.jpg",
        badge: "04 / Viral Style",
        description:
          "Fluid high-fashion posing movement and beauty grades engineered for audience retention.",
      },
      {
        id: "influencer-editorial-runway",
        title: "Editorial Model Portrait & Comp-Card Reel",
        tag: "Editorial Cut",
        category: "Influencer Shoot",
        src: "/2.mp4",
        poster: "/images/influencer-thumbs/inf-runway.jpg",
        badge: "05 / Runway Cut",
        description:
          "Sculpted directional key lighting and rhythmic creator motion crafted for international talent comp cards.",
      },
    ];
  }

  if (project.slug === "models-portfolio-shoots") {
    return [
      {
        id: "model-reel-1",
        title: "High-Fashion Editorial Model Reel & Comp-Card Motion",
        tag: "Editorial Reel",
        category: "Model Portfolio",
        src: "/viyana-production-final-video.mp4",
        poster: "/images/influencer-thumbs/inf-production.jpg",
        badge: "01 / Fashion Reel",
        description:
          "Sculpted key lighting, fluid high-fashion posing movement, and cinematic beauty grades for talent comp cards.",
      },
      {
        id: "model-reel-2",
        title: "Studio Model Commercial & Runway Pacing Master",
        tag: "Commercial Runway",
        category: "Studio Motion",
        src: "/viyana-commercial-reel.mp4",
        poster: "/images/influencer-thumbs/inf-commercial.jpg",
        badge: "02 / Commercial Runway",
        description:
          "Dynamic model movement and directional key strobe lighting designed for international casting and brand campaigns.",
      },
      {
        id: "model-transition-output",
        title: "Editorial Model Transformation & Transition Reel",
        tag: "Model Transition",
        category: "Beauty & Fashion",
        src: "/videos/TRANSITION OUTPUT.mp4",
        poster: "/images/model-shoot/thumbs/thumb-transition-output.jpg",
        badge: "03 / Transition Cut",
        description:
          "High-energy styling transformation cut combining crisp beat-matched match cuts, hair & makeup glamour lighting, and social pacing.",
      },
    ];
  }

  if (project.slug === "podcast-production") {
    return [
      {
        id: "podcast-1",
        title: "Broadcast Multi-Camera Studio Podcast Master",
        tag: "4K Broadcast",
        category: "Podcast Studio",
        src: "/showreel-video-4k-h264.mp4",
        youtubeId: project.youtubeVideoId,
        poster: "/images/video-thumbs/thumb-showreel-4k-h264.jpg",
        badge: "01 / Podcast Master",
        description:
          "Multi-camera 4K dynamic switching, broadcast Shure SM7B acoustic audio processing, and high-retention vertical clips.",
      },
    ];
  }

  if (project.slug === "advertisement") {
    return [
      {
        id: "ad-rohith-worexa",
        title: "Worexa Technologies — Brand Advertisement Film",
        tag: "Brand Commercial",
        category: "Advertisement",
        src: "/videos/ROHITH AD-compressed.mp4",
        poster: "/images/advertisement/thumb-rohith-ad.jpg",
        badge: "01 / Brand Ad",
        description:
          "High-impact corporate brand advertisement crafted for Worexa Technologies with crisp visual pacing and executive narrative.",
      },
    ];
  }

  if (project.slug === "studio-rental") {
    return [
      {
        id: "studio-1",
        title: "Acoustic Soundstage & Production Studio Tour",
        tag: "Studio Tour",
        category: "Studio Rental",
        src: "/showreel-video-4k-h264.mp4",
        poster: "/images/video-thumbs/thumb-showreel-4k-h264.jpg",
        badge: "01 / Studio Space",
        description:
          "Fully equipped production soundstage in Bangalore with Aputure/Profoto lighting grid, cyclorama wall, and client amenities.",
      },
    ];
  }

  // Fallback for any other projects
  const films: CinemaFilmItem[] = [];

  if (project.videos && project.videos.length > 0) {
    project.videos.forEach((vSrc, idx) => {
      films.push({
        id: `${project.slug}-vid-${idx + 1}`,
        title: `${project.title} — Reel ${String(idx + 1).padStart(2, "0")}`,
        tag: project.deliverableType || "Commercial Film",
        category: project.category,
        src: vSrc,
        poster: VIDEO_POSTER_MAP[vSrc] || project.gallery[idx] || defaultPoster,
        badge: `0${idx + 1} / Reel`,
        description: project.description,
      });
    });
  } else if (project.video) {
    films.push({
      id: `${project.slug}-main`,
      title: `${project.title} — Official Commercial Master`,
      tag: project.deliverableType || "Commercial Master",
      category: project.category,
      src: project.video,
      poster: VIDEO_POSTER_MAP[project.video] || defaultPoster,
      badge: "01 / Commercial Master",
      description: project.description,
    });
  } else {
    films.push({
      id: `${project.slug}-feature`,
      title: `${project.title} — Cinematic Showcase`,
      tag: project.deliverableType || "Brand Film",
      category: project.category,
      src: "/showreel-hero-4k.mp4",
      poster: "/images/video-thumbs/thumb-showreel-hero.jpg",
      badge: "01 / Featured Film",
      description: project.description,
    });
  }

  return films;
}

export function getProjectCinemaStills(project: Project): CinemaStillItem[] {
  if (EMPTY_MEDIA_WORK_SLUGS.has(project.slug) || EMPTY_STILLS_WORK_SLUGS.has(project.slug)) {
    return [];
  }

  if (project.slug === "graphic-design-and-visual-identity") {
    return [
      {
        id: "gd-prod-01",
        title: "Antique Gold Bangles Campaign Frame",
        category: "Product Shoot",
        tag: "Visual Identity",
        image: "/images/product-shoot/10-antique-gold-bangles-sculptural.jpg",
        alt: "Antique gold bangles editorial product still",
        description: "Editorial product campaign frame crafted for luxury brand visual systems.",
      },
      {
        id: "gd-prod-02",
        title: "Melanex Serum Studio Still",
        category: "Product Shoot",
        tag: "Packaging & Look",
        image: "/images/product-shoot/01-melanex-serum.jpg",
        alt: "Melanex skincare serum campaign photography",
        description: "Clean skincare formulation still with calibrated studio key lighting.",
      },
      {
        id: "gd-prod-03",
        title: "Heritage Gold Necklace Study",
        category: "Product Shoot",
        tag: "Jewellery Design",
        image: "/images/product-shoot/07-antique-gold-necklace-chess.jpg",
        alt: "Antique temple gold necklace editorial composition",
        description: "Crafted fine jewellery campaign still highlighting surface filigree.",
      },
      {
        id: "gd-prod-04",
        title: "Luxury Skincare Bottle Composition",
        category: "Product Shoot",
        tag: "Editorial Campaign",
        image: "/images/product-shoot/06-luxury-skincare-composition.jpg",
        alt: "Clinical luxury skincare dropper and bottle composition",
        description: "Crisp packaging study sculpted for digital billboards and brand kits.",
      },
      {
        id: "gd-prod-05",
        title: "Pearl Butterfly Fine Gold Chain",
        category: "Product Shoot",
        tag: "Conceptual Still",
        image: "/images/product-shoot/11-pearl-butterfly-gold-chain-nest.jpg",
        alt: "Fine gold link chain with mother-of-pearl butterflies",
        description: "Conceptual still life crafted for campaign print and digital lookbooks.",
      },
      {
        id: "gd-model-01",
        title: "Emerald Saree Model Editorial",
        category: "Model Portfolio",
        tag: "Lookbook",
        image: "/images/model-shoot/01-emerald-saree-model.jpg",
        alt: "Model in emerald silk saree architectural portrait",
        description: "Classic handloom editorial lookbook portrait crafted for brand campaigns.",
      },
      {
        id: "gd-model-02",
        title: "Midnight Sequin Saree Editorial",
        category: "Model Portfolio",
        tag: "Fashion Editorial",
        image: "/images/model-shoot/DSC06200 .jpg",
        alt: "Editorial fashion portrait in midnight gold-bordered saree",
        description: "High-contrast studio directional light crafted for fashion posters.",
      },
      {
        id: "gd-model-03",
        title: "Crimson Heritage Jewellery Portrait",
        category: "Model Portfolio",
        tag: "Editorial Pose",
        image: "/images/model-shoot/IMG_0656 .jpg",
        alt: "Traditional heritage portrait in crimson silk saree with temple gold jewellery",
        description: "Rich heritage color palette tailored for campaign lookbooks.",
      },
      {
        id: "gd-model-04",
        title: "Studio Fashion Frame 04",
        category: "Model Portfolio",
        tag: "Comp Card",
        image: "/images/model-shoot/DSC017321.jpg",
        alt: "Editorial studio model portrait frame 04",
        description: "Calibrated beauty lighting for campaign posters and digital lookbooks.",
      },
      {
        id: "gd-model-05",
        title: "Lavender Silk Drape Portrait",
        category: "Model Portfolio",
        tag: "Visual Identity",
        image: "/images/model-shoot/IMG_0833.jpg",
        alt: "High-fashion model portrait in lavender tissue silk saree",
        description: "Clean high-fashion framing ready for multi-platform brand design.",
      },
    ];
  }

  if (project.slug === "product-shoot") {
    return [
      {
        id: "prod-new-01",
        title: "Product Studio Still 01",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/1 copy (1).jpg",
        alt: "Viyana Productions Commercial Product Shoot 01",
        description: "Studio strobe lighting and calibrated product photography.",
      },
      {
        id: "prod-new-02",
        title: "Product Studio Still 02",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/2 copy.jpg",
        alt: "Viyana Productions Commercial Product Shoot 02",
        description: "High-precision commercial product still.",
      },
      {
        id: "prod-new-03",
        title: "Product Studio Still 03",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/3 copy (1).jpg",
        alt: "Viyana Productions Commercial Product Shoot 03",
        description: "Macro details and fine formulation textures.",
      },
      {
        id: "prod-new-04",
        title: "Product Studio Still 04",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/4 copy.jpg",
        alt: "Viyana Productions Commercial Product Shoot 04",
        description: "Studio composition and crisp reflections.",
      },
      {
        id: "prod-new-05",
        title: "Product Studio Still 05",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/5 copy.jpg",
        alt: "Viyana Productions Commercial Product Shoot 05",
        description: "Controlled studio highlights and clean geometry.",
      },
      {
        id: "prod-new-06",
        title: "Product Studio Still 06",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/6 copy.jpg",
        alt: "Viyana Productions Commercial Product Shoot 06",
        description: "Fine product design and packaging alignment.",
      },
      {
        id: "prod-new-07",
        title: "Product Studio Still 07",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/7 (1).jpg",
        alt: "Viyana Productions Commercial Product Shoot 07",
        description: "High-end product catalog lighting workflow.",
      },
      {
        id: "prod-new-08",
        title: "Product Studio Still 08",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/8.jpg",
        alt: "Viyana Productions Commercial Product Shoot 08",
        description: "Fine detail capture with calibrated color science.",
      },
      {
        id: "prod-new-09",
        title: "Product Studio Still 09",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/9.jpg",
        alt: "Viyana Productions Commercial Product Shoot 09",
        description: "Minimalist studio staging and clear product focus.",
      },
      {
        id: "prod-01",
        title: "Product Studio Still 01",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/01.jpg",
        alt: "Viyana Productions Commercial Product Shoot 01",
        description: "Studio strobe lighting and calibrated product photography.",
      },
      {
        id: "prod-02",
        title: "Product Studio Still 02",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1400.jpg",
        alt: "Viyana Productions Commercial Product Shoot 02",
        description: "High-precision commercial product still.",
      },
      {
        id: "prod-03",
        title: "Product Studio Still 03",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1417.jpg",
        alt: "Viyana Productions Commercial Product Shoot 03",
        description: "Macro details and fine formulation textures.",
      },
      {
        id: "prod-04",
        title: "Product Studio Still 04",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1425.jpg",
        alt: "Viyana Productions Commercial Product Shoot 04",
        description: "Studio composition and crisp reflections.",
      },
      {
        id: "prod-05",
        title: "Product Studio Still 05",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1406.jpg",
        alt: "Viyana Productions Commercial Product Shoot 05",
        description: "Controlled studio highlights and clean geometry.",
      },
      {
        id: "prod-06",
        title: "Product Studio Still 06",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1410.jpg",
        alt: "Viyana Productions Commercial Product Shoot 06",
        description: "Fine product design and packaging alignment.",
      },
      {
        id: "prod-07",
        title: "Product Studio Still 07",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1434 .jpg",
        alt: "Viyana Productions Commercial Product Shoot 07",
        description: "High-end product catalog lighting workflow.",
      },
      {
        id: "prod-08",
        title: "Product Studio Still 08",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1440 .jpg",
        alt: "Viyana Productions Commercial Product Shoot 08",
        description: "Fine detail capture with calibrated color science.",
      },
      {
        id: "prod-09",
        title: "Product Studio Still 09",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1452 .jpg",
        alt: "Viyana Productions Commercial Product Shoot 09",
        description: "Sleek product framing and lighting.",
      },
      {
        id: "prod-10",
        title: "Product Studio Still 10",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1459 .jpg",
        alt: "Viyana Productions Commercial Product Shoot 10",
        description: "Sensorial product presentation and finish.",
      },
      {
        id: "prod-11",
        title: "Product Studio Still 11",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1463 .jpg",
        alt: "Viyana Productions Commercial Product Shoot 11",
        description: "Architectural lighting with pristine highlights.",
      },
      {
        id: "prod-12",
        title: "Product Studio Still 12",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1476 .jpg",
        alt: "Viyana Productions Commercial Product Shoot 12",
        description: "Crisp studio clarity and reflections.",
      },
      {
        id: "prod-13",
        title: "Product Studio Still 13",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1483 .jpg",
        alt: "Viyana Productions Commercial Product Shoot 13",
        description: "Macro focus on intricate product design.",
      },
      {
        id: "prod-14",
        title: "Product Studio Still 14",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1492.jpg",
        alt: "Viyana Productions Commercial Product Shoot 14",
        description: "Premium editorial styling and staging.",
      },
      {
        id: "prod-15",
        title: "Product Studio Still 15",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1386 .jpg",
        alt: "Viyana Productions Commercial Product Shoot 15",
        description: "Refined studio lighting and surface texture.",
      },
      {
        id: "prod-16",
        title: "Product Studio Still 16",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1393 copy.jpg",
        alt: "Viyana Productions Commercial Product Shoot 16",
        description: "Dramatic product angles and macro depth.",
      },
      {
        id: "prod-17",
        title: "Product Studio Still 17",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1397 11.jpg",
        alt: "Viyana Productions Commercial Product Shoot 17",
        description: "Commercial packshot with balanced illumination.",
      },
      {
        id: "prod-18",
        title: "Product Studio Still 18",
        category: "Product",
        tag: "Commercial Shoot",
        image: "/images/product-shoot/IMG_1397 copy.jpg",
        alt: "Viyana Productions Commercial Product Shoot 18",
        description: "Clean composition for high-converting marketing campaigns.",
      },
      {
        id: "01",
        title: "Antique Temple Gold Necklace — Chessboard Study",
        category: "Jewellery",
        tag: "Fine Jewellery · Antique Gold",
        image: "/images/product-shoot/07-antique-gold-necklace-chess.jpg",
        alt: "Handcrafted antique gold necklace and jhumkas on wooden chessboard",
        description:
          "Rich warm temple gold with handcrafted filigree and ruby bead accents, staged across a rustic chessboard with royal chess pieces.",
      },
      {
        id: "02",
        title: "Artisanal Gold Filigree Jhumkas with Sapphire Beads",
        category: "Jewellery",
        tag: "Earrings · Bridal & Festive",
        image: "/images/product-shoot/08-filigree-jhumkas-blue-beads.jpg",
        alt: "Gold filigree jhumka earrings with deep blue droplet beads suspended against architectural lattice",
        description:
          "Intricate jaali dome work adorned with royal blue droplet beads, highlighting delicate gold metallurgy against clean architectural contrast.",
      },
      {
        id: "03",
        title: "Peacock Motif Antique Gold Studs — Parisian Accent",
        category: "Jewellery",
        tag: "Earrings · Heritage Craft",
        image: "/images/product-shoot/09-peacock-gold-earrings-eiffel.jpg",
        alt: "Peacock motif antique gold stud earrings with ruby stones mounted on bronze Eiffel tower",
        description:
          "Traditional Mayura peacock carvings with ruby eyes mounted on a Parisian bronze spire, blending heritage craftsmanship with contemporary concept.",
      },
      {
        id: "04",
        title: "Sculptural Antique Gold Bangles — Contrast Composition",
        category: "Jewellery",
        tag: "Bangles · Luxury Editorial",
        image: "/images/product-shoot/10-antique-gold-bangles-sculptural.jpg",
        alt: "Antique gold bangles displayed on matte black mannequin hands breaking through white paper",
        description:
          "High-contrast studio editorial featuring antique gold floral kadas held by matte black sculptural hands emerging from torn white paper.",
      },
      {
        id: "05",
        title: "Pearl Butterfly Fine Gold Chain — Nest Installation",
        category: "Jewellery",
        tag: "Neckwear · Minimalist Luxury",
        image: "/images/product-shoot/11-pearl-butterfly-gold-chain-nest.jpg",
        alt: "Delicate gold link chain with sculpted pearl butterflies draped over porcelain egg in straw nest",
        description:
          "Organic conceptual still life featuring iridescent mother-of-pearl butterflies on a fine gold chain, delicately draped over an egg in a natural twig nest.",
      },
      {
        id: "06",
        title: "Dewexa Dermal Bio Cloud Cream — Podium & Packaging",
        category: "Skincare",
        tag: "Moisturizer · 50 g",
        image: "/images/product-shoot/dewexa-biocloud-cream-podium.jpg",
        alt: "Dermera Dewexa Dermal Bio Cloud Cream jar with crimson luxury box on studio podium",
        description:
          "Polished gold metallic lid paired with textured crimson red carton, angled with razor-sharp reflection on studio pedestal.",
      },
      {
        id: "07",
        title: "Dewexa Dermal Bio Cloud Cream — Zero-Gravity Bubbles",
        category: "Skincare",
        tag: "Moisturizer · 50 g",
        image: "/images/product-shoot/dewexa-biocloud-cream-bubbles.jpg",
        alt: "Dermera Dewexa Dermal Bio Cloud Cream floating with crystalline bubbles on soft azure blue",
        description:
          "Weightless studio levitation surrounded by crystalline water spheres on soft azure blue backdrop.",
      },
      {
        id: "08",
        title: "Luminex Luminous Face Wash — Foaming Lather In-Hand",
        category: "Skincare",
        tag: "Cleanser · 100 ml",
        image: "/images/product-shoot/luminex-facewash-foam-hand.jpg",
        alt: "Dermera Luminex face wash tube held in hand with rich cleansing lather",
        description:
          "Matte black tube nestled in rich cloud-like cleansing lather against a fresh studio backdrop.",
      },
      {
        id: "09",
        title: "Luminex Luminous Face Wash — Botanical Moisture & Dewdrop",
        category: "Skincare",
        tag: "Cleanser · 100 ml",
        image: "/images/product-shoot/luminex-facewash-botanical-dew.jpg",
        alt: "Dermera Luminex face wash tube resting on foam with fresh green leaves and dew drops",
        description:
          "Resting on dense white cleansing foam framed by dew-kissed betel leaves on organic green set.",
      },
      {
        id: "10",
        title: "Luminex Luminous Face Wash — Golden Gel Texture Pour",
        category: "Skincare",
        tag: "Cleanser · 100 ml",
        image: "/images/product-shoot/luminex-facewash-gel-pour.jpg",
        alt: "Dermera Luminex face wash dispensing viscous golden cleansing gel into hand",
        description:
          "Sensorial dispensing action capturing golden amber cleansing gel streaming into open palm on peach backdrop.",
      },
      {
        id: "11",
        title: "Genex Advanced PDRN+ Revitalizing Serum — Liquid Ribbon Motion",
        category: "Skincare",
        tag: "Serum · 30 ml",
        image: "/images/product-shoot/genex-pdrn-serum-ribbons.jpg",
        alt: "Dermera Genex Advanced PDRN+ serum bottle with swirling pink liquid ribbons and bubbles",
        description:
          "Frosted glass dispenser enveloped in dynamic swirling pink serum ribbons and ambient droplets.",
      },
      {
        id: "12",
        title: "Primex Dermal Repair Toner Cum Face Serum — Silhouette Study",
        category: "Skincare",
        tag: "Serum · 30 ml",
        image: "/images/product-shoot/primex-toner-serum-silhouette.jpg",
        alt: "Dermera Primex Dermal Repair Toner Serum floating with silhouette hands behind scrim",
        description:
          "Conceptual editorial installation with floating golden elixir surrounded by ethereal shadowy hands behind diffused silk scrim.",
      },
      {
        id: "13",
        title: "Dermera Luxury Clinical Formulation & Dropper Composition",
        category: "Skincare",
        tag: "Formulation · 50 ml",
        image: "/images/product-shoot/06-luxury-skincare-composition.jpg",
        alt: "High-end clinical skincare dropper and bottle composition with crisp studio highlights",
        description:
          "Precision laboratory lighting accentuating crystal-clear dropper pipette, liquid refraction, and luxury medical-grade cosmetic finishes.",
      },
      {
        id: "14",
        title: "Dermera Cellular Repair Essence — Monochromatic Studio Still",
        category: "Skincare",
        tag: "Essence · 100 ml",
        image: "/images/product-shoot/07-dermal-repair-studio.jpg",
        alt: "Dermera Cellular Repair Essence bottle on matte studio pedestal with dramatic edge light",
        description:
          "Sleek sculptural bottle geometry framed with controlled gradient softbox lighting and rich organic reflections.",
      },
      {
        id: "15",
        title: "Luminex Luminous Face Wash — Dynamic Splash & Active Cleanse",
        category: "Cleanser",
        tag: "Face Wash · 100 ml",
        image: "/images/product-shoot/luminex-facewash-splash-active.jpg",
        alt: "Dermera Luminex face wash tube surrounded by dynamic high-speed water splash droplets",
        description:
          "High-speed strobe capture freezing micro-droplets and fluid splash movement around the matte black cleanser tube.",
      },
      {
        id: "16",
        title: "Melanex Intensive Complexion Elixir — Macro Dropper Study",
        category: "Serum",
        tag: "Elixir · 30 ml",
        image: "/images/product-shoot/melanex-complexion-elixir-dropper.jpg",
        alt: "Macro photography of golden serum dropper suspended with glistening droplet over luxury packaging",
        description:
          "Macro optical magnification capturing surface tension on golden serum bead against soft amber studio ambiance.",
      },
      {
        id: "17",
        title: "Genex Advanced PDRN+ Serum — Precision Dispenser & Texture",
        category: "Serum",
        tag: "Serum · 30 ml",
        image: "/images/product-shoot/genex-pdrn-serum-macro-detail.jpg",
        alt: "Close-up macro detail of Genex PDRN+ serum pump and embossed metallic bottle finish",
        description:
          "Tactile industrial design study showcasing pristine nozzle tolerances, micro-engraved lettering, and silky serum texture.",
      },
      {
        id: "18",
        title: "Spiculex Dermal Infusion System — Architectural Stone Podium",
        category: "Skincare",
        tag: "Treatment · 50 ml",
        image: "/images/product-shoot/spiculex-dermal-infusion-podium.jpg",
        alt: "Spiculex dermal skincare bottle resting on travertine stone pedestal with warm architectural light",
        description:
          "Warm travertine stone textures, organic shadows, and premium packaging alignment designed for luxury e-commerce conversion.",
      },
    ];
  }

  if (project.slug === "influencer-shoot") {
    return [
      {
        id: "01",
        title: "Featured Influencer Film · 4K Edition",
        category: "Creator Showcase",
        tag: "Creator Showcase",
        image: "/reel-01-poster.jpg",
        alt: "Featured Influencer Film · 4K Edition",
        description: "Editorial portrait and high-engagement creator storytelling shot in Bangalore.",
      },
      {
        id: "02",
        title: "Influencer Lifestyle Editorial Motion Master",
        category: "Lifestyle Motion",
        tag: "Lifestyle Motion",
        image: "/reel-02-poster.jpg",
        alt: "Influencer Lifestyle Editorial Motion Master",
        description: "Lifestyle creator motion master with calibrated natural light.",
      },
      {
        id: "03",
        title: "Model & Brand Fashion Reel",
        category: "Fashion Reel",
        tag: "Fashion Reel",
        image: "/images/model-shoot/01-emerald-saree-model.jpg",
        alt: "Model & Brand Fashion Reel",
        description: "High-fashion apparel editorial and brand collaboration.",
      },
      {
        id: "04",
        title: "Style Motion & High-Fashion Aesthetics Cut",
        category: "Viral Style",
        tag: "Viral Style",
        image: "/images/model-shoot/02-black-sequin-saree.jpg",
        alt: "Style Motion & High-Fashion Aesthetics Cut",
        description: "Black sequin saree styling with sculpted rim lighting.",
      },
      {
        id: "05",
        title: "Editorial Model Portrait & Comp-Card Reel",
        category: "Editorial Motion",
        tag: "Editorial Cut",
        image: "/images/model-shoot/03-temple-heritage-pose.jpg",
        alt: "Editorial Model Portrait & Comp-Card Reel",
        description: "Temple heritage architectural pose and talent comp card master.",
      },
    ];
  }

  const images =
    Array.isArray(project.gallery) && project.gallery.length > 0
      ? project.gallery
      : project.thumbnail
      ? [project.thumbnail]
      : [];

  return images.map((img, idx) => {
    const subtitle =
      project.highlights?.[idx]?.subtitle ||
      project.keyFeatures?.[idx] ||
      `${project.title} production still crafted by Viyana Productions in Bangalore.`;

    const title =
      project.highlights?.[idx]?.title ||
      `${project.title} — Frame ${String(idx + 1).padStart(2, "0")}`;

    return {
      id: String(idx + 1).padStart(2, "0"),
      title,
      category: project.category,
      tag: project.deliverableType || "Production Still",
      image: img,
      alt: `${project.title} still ${idx + 1}`,
      description: subtitle,
    };
  });
}

export default function WorkDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug || p.aliases?.includes(slug!));

  if (!project) {
    return <Navigate to="/not-found" />;
  }

  if (project.slug !== slug) {
    return <Navigate to={`/work/${project.slug}`} replace />;
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const nextProjectIdx = (currentIdx + 1) % projects.length;
  const nextProject = projects[nextProjectIdx];

  return (
    <UniversalWorkCinemaPage
      project={project}
      nextProject={nextProject}
      categoryIndex={currentIdx + 1}
    />
  );
}

export function UniversalWorkCinemaPage({
  project,
  nextProject,
  categoryIndex,
}: {
  project: Project;
  nextProject: Project;
  categoryIndex: number;
}) {
  const films = getProjectCinemaFilms(project);
  const stills = getProjectCinemaStills(project);

  const [selectedVideoIdx, setSelectedVideoIdx] = useState<number | null>(null);
  const [isVideoBuffering, setIsVideoBuffering] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const toMediaUrl = (url?: string) => (url && url.startsWith("/") ? encodeURI(url) : url || "");

  // Inquiry Form States
  const [inquiry, setInquiry] = useState({ name: "", email: "", phone: "", message: "" });
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopy = (text: string, type: "email" | "phone" | "address") => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      if (type === "email") {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else if (type === "phone") {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
      } else if (type === "address") {
        setCopiedAddress(true);
        setTimeout(() => setCopiedAddress(false), 2000);
      }
    }
  };

  const handleInquirySubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmittingInquiry(true);
    setInquiryError(null);

    const payload = {
      name: inquiry.name.trim(),
      email: inquiry.email.trim(),
      phone: inquiry.phone.trim(),
      service: project.title,
      message: inquiry.message.trim(),
    };

    try {
      let response: Response | null = null;
      let lastErrorMessage = "";

      // 1. Try relative endpoints in sequence (Node/Vercel -> PHP on Hostinger -> Root PHP)
      const endpointsToTry = ["/api/contact", "/api/contact.php", "/contact.php"];
      for (const endpoint of endpointsToTry) {
        if (response) break;
        try {
          const fetchRes = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
          });

          const contentType = fetchRes.headers.get("content-type") || "";
          if (!contentType.includes("application/json")) {
            continue;
          }

          if (fetchRes.ok) {
            response = fetchRes;
            break;
          } else {
            try {
              const errData = (await fetchRes.json()) as { error?: string };
              if (errData?.error) lastErrorMessage = errData.error;
            } catch {
              // Non-JSON response
            }
          }
        } catch {
          // Network error on this endpoint, try next
        }
      }

      // 2. Fallback to local server on port 3001 if on localhost
      if (!response && typeof window !== "undefined") {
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
              response = fallbackRes;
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

      if (!response) {
        throw new Error(
          lastErrorMessage || "Unable to send your message right now. Please try again or reach out directly."
        );
      }

      const text = await response.text();
      let result: { success?: boolean; error?: string } = {};
      try {
        result = JSON.parse(text);
      } catch {
        if (!response.ok) {
          throw new Error("Unable to parse server response.");
        }
      }

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to send your message. Please try again.");
      }

      setInquirySubmitted(true);
    } catch (error: unknown) {
      setInquiryError(
        error instanceof Error ? error.message : "Unable to send your message. Please try again."
      );
    } finally {
      setIsSubmittingInquiry(false);
    }
  };

  // Keyboard navigation for Lightbox & Video Modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (e.key === "Escape") setLightboxIndex(null);
        if (e.key === "ArrowLeft") {
          setLightboxIndex((prev) => (prev === 0 ? stills.length - 1 : (prev ?? 1) - 1));
        }
        if (e.key === "ArrowRight") {
          setLightboxIndex((prev) => (prev === stills.length - 1 ? 0 : (prev ?? 0) + 1));
        }
      }

      if (selectedVideoIdx !== null) {
        if (e.key === "Escape") setSelectedVideoIdx(null);
        if (e.key === "ArrowLeft") {
          setSelectedVideoIdx((prev) => (prev === 0 ? films.length - 1 : (prev ?? 1) - 1));
        }
        if (e.key === "ArrowRight") {
          setSelectedVideoIdx((prev) => (prev === films.length - 1 ? 0 : (prev ?? 0) + 1));
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, selectedVideoIdx, stills.length, films.length]);

  return (
    <main className="bg-[#fbfaf8] text-[#20201e] min-h-screen selection:bg-[#111827] selection:text-white overflow-x-hidden font-sans">
      <SEO
        title={project.seo?.metaTitle || `${project.title} | Viyana Productions`}
        description={project.seo?.metaDescription || project.description}
        keywords={project.seo?.metaKeywords || `${project.title.toLowerCase()}, video production, bangalore`}
        ogTitle={project.seo?.ogTitle || `${project.title} | Viyana Productions`}
        ogType={project.seo?.ogType || "website"}
        ogDescription={project.seo?.ogDescription || project.description}
        ogUrl={project.seo?.ogUrl || `https://viyana.productions/work/${project.slug}`}
        ogSiteName="Viyana Productions"
        ogImage={project.seo?.ogImage || project.thumbnail || "https://viyana.productions/logo-black.png"}
        canonical={project.seo?.canonical || `https://viyana.productions/work/${project.slug}`}
      />

      <Navbar />

      {/* 1. HERO: FIRST KEEP TITLE AND LITTLE CONTENT WHAT IS THERE THAT ONLY */}
      <section className="relative pt-28 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-8 lg:px-16 bg-[#fbfaf8] border-b border-[#e7e6e2] overflow-hidden">
        <div className="container mx-auto max-w-6xl relative z-10">
          {/* Eyebrow */}
          <div className="eyebrow mb-4">
            <span className="eyebrow-bullet" />
            <span>
              WORK ARCHIVE / {project.deliverableType || project.category}
            </span>
          </div>

          {/* Title First */}
          <h1 className="page-title mb-4">
            {project.title}
            <em>.</em>
          </h1>

          {/* Little Content What Is There That Only */}
          <p className="section-note text-base sm:text-lg max-w-3xl leading-relaxed text-[#4b5563]">
            {project.description}
          </p>
        </div>
      </section>

      {/* 2. SECTION 1: VIDEOS (3, 3 IN A ROW — OR EMBEDDED YOUTUBE + INSTAGRAM PODCAST SHOWCASE) */}
      {(project.slug === "podcast-production" || films.length > 0) && (
        <section id="cinema-films" className="py-16 sm:py-20 px-4 sm:px-8 lg:px-16 bg-white relative border-b border-[#e7e6e2]">
          <div className="container mx-auto max-w-6xl space-y-10">
            {/* Section Heading Only */}
            <div className="border-b border-[#e7e6e2] pb-6">
              <h2 className="section-title">
                Featured <em>Films.</em>
              </h2>
            </div>

            {project.slug === "podcast-production" ? (
              <PodcastEmbedsSection />
            ) : (
              /* 3, 3 in a Row Video-Only Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {films.map((film, idx) => (
                  <div
                    key={film.id || idx}
                    onClick={() => {
                      setVideoError(false);
                      setIsVideoBuffering(true);
                      setSelectedVideoIdx(idx);
                    }}
                    className="group rounded-2xl overflow-hidden bg-white border border-[#e7e6e2] hover:border-[#ca8a04] transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer"
                  >
                    {/* Portrait/Clip Frame with Real Video Frame Thumbnail */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-black flex items-center justify-center">
                      <img
                        src={toMediaUrl(film.poster)}
                        alt={film.title}
                        loading={idx < 6 ? "eager" : "lazy"}
                        decoding="async"
                        className={`w-full h-full ${
                          film.isLandscape
                            ? "object-contain bg-[#0c0d0e]"
                            : "object-cover object-[center_20%]"
                        } group-hover:scale-105 transition-transform duration-500`}
                      />
                      <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                        <span className="w-14 h-14 rounded-full bg-black/55 group-hover:bg-amber-400 group-hover:text-black text-white border border-white/40 backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-2xl group-hover:scale-110">
                          <Play size={20} className="fill-current ml-0.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. SECTION 2: IMAGES (SAME FORMAT: 3, 3 IN A ROW) */}
      {stills.length > 0 && (
        <section id="stills-catalog" className="py-16 sm:py-20 px-4 sm:px-8 lg:px-16 bg-[#fbfaf8] relative border-b border-[#e7e6e2]">
          <div className="container mx-auto max-w-6xl space-y-10">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e7e6e2] pb-6">
              <div>
                <div className="eyebrow mb-2">
                  <span className="eyebrow-bullet" />
                  <span>HIGH-RESOLUTION CATALOG</span>
                </div>
                <h2 className="section-title">
                  Editorial <em>Stills.</em>
                </h2>
              </div>
              <p className="section-note text-sm max-w-md text-[#4b5563]">
                Pin-sharp macro glass, cinematic color science, and calibrated lighting workflow. Tap any photo to expand into fullscreen.
              </p>
            </div>

            {/* 3, 3 in a Row Images Grid (Clean Image Only Cards) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {stills.map((still, idx) => (
                <div
                  key={still.id || idx}
                  onClick={() => setLightboxIndex(idx)}
                  className="group rounded-2xl overflow-hidden bg-white border border-[#e7e6e2] hover:border-[#ca8a04] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col cursor-pointer"
                >
                  {/* Image Container with 4:5 Aspect Ratio */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f4f3f0] flex items-center justify-center p-3">
                    <img
                      src={toMediaUrl(still.image)}
                      alt={still.alt}
                      loading={idx < 6 ? "eager" : "lazy"}
                      decoding="async"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Category Pill Tag */}
                    <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-white/90">
                      {still.category}
                    </span>

                    {/* Zoom Icon Hover Overlay */}
                    <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/80 group-hover:bg-amber-400 group-hover:text-black text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-lg">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. SECTION 3: CONTACT FORM DIRECTLY AFTER IMAGES (PORTFOLIO DESIGN STYLE) */}
      <section id="book-shoot" className="py-16 sm:py-24 px-4 sm:px-8 lg:px-16 bg-[#f4f3f0] relative border-b border-[#e7e6e2]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Studio Direct Desks & Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <div className="eyebrow mb-3">
                  <span className="eyebrow-bullet" />
                  <span>PROJECT INQUIRY</span>
                </div>
                <h2 className="section-title mb-4">
                  Start Your <em>Campaign.</em>
                </h2>
                <p className="section-note text-sm sm:text-base leading-relaxed text-[#4b5563]">
                  Let us craft unforgettable stills and cinematic films for your brand. Reach out to our Bangalore studio directly or submit a project brief below.
                </p>
              </div>

              {/* Direct Info Desks */}
              <div className="space-y-3 pt-2">
                {/* Email */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white hover:border-[#111827] border border-[#e7e6e2] shadow-sm transition-all">
                  <a
                    href="mailto:info@viyana.productions"
                    className="flex items-center gap-3 min-w-0"
                  >
                    <Mail className="w-4 h-4 text-[#ca8a04] shrink-0" />
                    <span className="text-xs sm:text-sm font-mono text-[#111827] truncate">
                      info@viyana.productions
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("info@viyana.productions", "email")}
                    className="p-1.5 rounded-lg hover:bg-neutral-100 text-[#6b7280] hover:text-[#111827] transition-colors cursor-pointer shrink-0 ml-2"
                    title="Copy Email"
                  >
                    {copiedEmail ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white hover:border-[#111827] border border-[#e7e6e2] shadow-sm transition-all">
                  <a
                    href="tel:+919187233615"
                    className="flex items-center gap-3 min-w-0"
                  >
                    <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-xs sm:text-sm font-mono text-[#111827] truncate">
                      +91 91872 33615
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("+919187233615", "phone")}
                    className="p-1.5 rounded-lg hover:bg-neutral-100 text-[#6b7280] hover:text-[#111827] transition-colors cursor-pointer shrink-0 ml-2"
                    title="Copy Phone"
                  >
                    {copiedPhone ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  </button>
                </div>

                {/* Studio Location */}
                <a
                  href="https://www.google.com/maps?cid=13843918391266491417&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF&hl=en&gl=IN&source=embed"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-4 rounded-xl bg-white hover:border-[#111827] border border-[#e7e6e2] shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#ca8a04]" />
                      <span className="text-xs font-mono uppercase tracking-wider text-[#111827] font-semibold">
                        Bengaluru Studio HQ
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#6b7280] group-hover:text-[#111827] transition-colors" />
                  </div>
                  <p className="text-xs text-[#4b5563] leading-relaxed font-sans">
                    4th Floor, Gopalan Workspace, Kathriguppe Main Rd, 3rd Phase, Banashankari 3rd Stage, Bengaluru 560085
                  </p>
                </a>
              </div>
            </div>

            {/* Right: High-Impact Luxury Form Card */}
            <div className="lg:col-span-7 bg-white text-neutral-900 p-6 sm:p-9 md:p-10 rounded-2xl sm:rounded-3xl border border-[#e7e6e2] shadow-lg relative overflow-hidden">
              {inquirySubmitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-2xl font-bold">
                    ✓
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-2xl font-serif font-bold uppercase text-neutral-900">
                      Inquiry Received
                    </h3>
                    <p className="text-sm text-neutral-600 max-w-xs mx-auto font-sans">
                      Thank you, {inquiry.name}. Our production team will contact you within 24 hours.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setInquiry({ name: "", email: "", phone: "", message: "" });
                      setInquirySubmitted(false);
                    }}
                    className="mt-3 text-xs font-mono uppercase tracking-wider text-neutral-500 hover:text-black underline cursor-pointer transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4 relative z-10">
                  <div className="space-y-1.5 border-b border-[#e7e6e2] pb-4">
                    <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#55534e] block font-semibold">
                      INQUIRE FOR {project.title.toUpperCase()}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-serif text-[#111827]">
                      Start Your <em>Campaign.</em>
                    </h3>
                    <p className="text-xs text-[#4b5563] font-sans">
                      Let us craft unforgettable stills and cinematic films for your brand.
                    </p>
                  </div>

                  <label className="block rounded-2xl bg-[#fbfaf8] border border-[#e7e6e2] focus-within:bg-white focus-within:border-[#111827] focus-within:ring-2 focus-within:ring-[#111827]/10 px-4 py-2.5 transition-all cursor-text">
                    <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-[#6b7280] font-semibold mb-1">
                      Name *
                    </span>
                    <input
                      type="text"
                      name="name"
                      value={inquiry.name}
                      onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                      required
                      className="w-full bg-transparent text-base sm:text-sm font-sans font-medium text-[#111827] focus:outline-none"
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <label className="block rounded-2xl bg-[#fbfaf8] border border-[#e7e6e2] focus-within:bg-white focus-within:border-[#111827] focus-within:ring-2 focus-within:ring-[#111827]/10 px-4 py-2.5 transition-all cursor-text">
                      <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-[#6b7280] font-semibold mb-1">
                        Email Address *
                      </span>
                      <input
                        type="email"
                        name="email"
                        value={inquiry.email}
                        onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                        required
                        className="w-full bg-transparent text-base sm:text-sm font-sans font-medium text-[#111827] focus:outline-none"
                      />
                    </label>

                    <label className="block rounded-2xl bg-[#fbfaf8] border border-[#e7e6e2] focus-within:bg-white focus-within:border-[#111827] focus-within:ring-2 focus-within:ring-[#111827]/10 px-4 py-2.5 transition-all cursor-text">
                      <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-[#6b7280] font-semibold mb-1">
                        Phone Number *
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        value={inquiry.phone}
                        onChange={(e) => setInquiry({ ...inquiry, phone: e.target.value })}
                        required
                        className="w-full bg-transparent text-base sm:text-sm font-sans font-medium text-[#111827] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block rounded-2xl bg-[#fbfaf8] border border-[#e7e6e2] focus-within:bg-white focus-within:border-[#111827] focus-within:ring-2 focus-within:ring-[#111827]/10 px-4 py-3 transition-all cursor-text">
                    <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-[#6b7280] font-semibold mb-1.5">
                      Project Details &amp; Timeline *
                    </span>
                    <textarea
                      name="message"
                      value={inquiry.message}
                      onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                      required
                      rows={4}
                      className="w-full bg-transparent resize-none text-base sm:text-sm font-sans font-medium text-[#111827] focus:outline-none leading-relaxed"
                    />
                  </label>

                  {inquiryError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-2xl bg-[#fbfaf8] border border-[#111827] text-xs font-mono text-[#111827] leading-relaxed flex items-start gap-2"
                    >
                      <span className="font-bold">!</span>
                      <span>{inquiryError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmittingInquiry}
                    className="w-full py-4 px-6 rounded-full bg-[#111827] hover:bg-black text-white font-mono text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95 disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmittingInquiry ? "PROCESSING INQUIRY..." : `SUBMIT ${project.title.toUpperCase()} INQUIRY →`}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. NEXT PROJECT TEASER */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-12 border-t border-[#e7e6e2] overflow-hidden bg-white group/next">
        <div className="relative z-10 container mx-auto max-w-4xl text-center flex flex-col items-center">
          <div className="eyebrow mb-3">
            <span className="eyebrow-bullet" />
            <span>
              UP NEXT / {nextProject.category}
            </span>
          </div>

          <Link
            to={`/work/${nextProject.slug}`}
            className="group/title block mb-4 max-w-2xl"
          >
            <h2 className="section-title group-hover/title:text-[#ca8a04] transition-colors">
              {nextProject.title}<em>.</em>
            </h2>
          </Link>

          <p className="section-note text-sm max-w-lg mb-8 text-[#4b5563]">
            {nextProject.description}
          </p>

          <Link
            to={`/work/${nextProject.slug}`}
            className="group/btn inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-[#111827] text-white font-mono text-xs uppercase tracking-widest font-bold hover:bg-[#ca8a04] hover:text-black hover:scale-105 active:scale-95 transition-all shadow-lg"
          >
            <span>EXPLORE {nextProject.title}</span>
            <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </section>

      {/* 6. REDUCED LUXURY FOOTER */}
      <Footer variant="light" hideCtaBanner={true} />

      {/* VIDEO THEATER MODAL */}
      <AnimatePresence>
        {selectedVideoIdx !== null && films[selectedVideoIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex flex-col justify-center items-center p-4 sm:p-8"
            onClick={() => setSelectedVideoIdx(null)}
          >
            {/* Header bar with Back & Close buttons */}
            <div
              className="flex items-center justify-between gap-3 w-full max-w-5xl mb-3 sm:mb-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setSelectedVideoIdx(null)}
                  aria-label="Back to work page"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white text-white hover:text-black border border-white/25 text-xs font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer shrink-0 active:scale-95"
                >
                  <ArrowLeft size={15} />
                  <span>Back</span>
                </button>
                <div className="min-w-0">
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-amber-400 block truncate">
                    FILM 0{selectedVideoIdx + 1} OF 0{films.length} · {films[selectedVideoIdx].tag}
                  </span>
                  <h3 className="font-serif text-base sm:text-2xl text-white font-medium line-clamp-1">
                    {films[selectedVideoIdx].title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVideoIdx(null)}
                aria-label="Close video modal"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-all cursor-pointer border border-white/20 shrink-0"
              >
                <X size={20} />
              </button>
            </div>

            {/* Video Frame */}
            <div
              className="relative w-full max-w-5xl aspect-video max-h-[68vh] rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/15"
              onClick={(e) => e.stopPropagation()}
            >
              {films[selectedVideoIdx].youtubeId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${films[selectedVideoIdx].youtubeId}?autoplay=1&playsinline=1&rel=0`}
                  title={films[selectedVideoIdx].title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <>
                  <video
                    key={films[selectedVideoIdx].src}
                    src={toMediaUrl(films[selectedVideoIdx].src)}
                    poster={toMediaUrl(films[selectedVideoIdx].poster)}
                    autoPlay
                    controls
                    playsInline
                    preload="auto"
                    onLoadStart={() => {
                      setIsVideoBuffering(true);
                      setVideoError(false);
                    }}
                    onCanPlay={() => setIsVideoBuffering(false)}
                    onPlaying={() => setIsVideoBuffering(false)}
                    onWaiting={() => setIsVideoBuffering(true)}
                    onError={() => {
                      setIsVideoBuffering(false);
                      setVideoError(true);
                    }}
                    className="w-full h-full object-contain bg-black"
                  />
                  {isVideoBuffering && !videoError && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/45 pointer-events-none">
                      <Loader2 className="w-8 h-8 animate-spin text-white" />
                    </div>
                  )}
                  {videoError && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/80 text-white p-6 text-center">
                      <p className="text-sm font-sans text-white/85">
                        Video stream took too long or could not load.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setVideoError(false);
                          setIsVideoBuffering(true);
                          const current = selectedVideoIdx;
                          setSelectedVideoIdx(null);
                          requestAnimationFrame(() => setSelectedVideoIdx(current));
                        }}
                        className="px-4 py-2 rounded-full bg-white text-black text-xs font-mono uppercase tracking-wider font-semibold cursor-pointer"
                      >
                        Retry Video
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Navigation Buttons (when multiple films) */}
            {films.length > 1 && (
              <div
                className="flex items-center gap-4 mt-4"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedVideoIdx((prev) =>
                      prev === 0 ? films.length - 1 : (prev ?? 1) - 1
                    )
                  }
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white text-white hover:text-black text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border border-white/20"
                >
                  <ChevronLeft size={16} /> Previous Film
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedVideoIdx((prev) =>
                      prev === films.length - 1 ? 0 : (prev ?? 0) + 1
                    )
                  }
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white text-white hover:text-black text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border border-white/20"
                >
                  Next Film <ChevronRight size={16} />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* LIGHTBOX HIGH-RESOLUTION MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && stills[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Bar with Back & Close buttons */}
            <div
              className="flex items-center justify-between gap-3 z-10 max-w-6xl mx-auto w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Back to work page"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white text-white hover:text-black border border-white/25 text-xs font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer shrink-0 active:scale-95"
                >
                  <ArrowLeft size={15} />
                  <span>Back</span>
                </button>
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-amber-400 block truncate">
                    FRAME 0{lightboxIndex + 1} OF 0{stills.length} · {stills[lightboxIndex].category}
                  </span>
                  <h3 className="text-sm sm:text-xl font-serif text-white font-medium line-clamp-1">
                    {stills[lightboxIndex].title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image modal"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-all cursor-pointer border border-white/20 shrink-0"
              >
                <X size={20} />
              </button>
            </div>

            {/* Central Media Container with Prev/Next */}
            <div
              className="relative flex-1 flex items-center justify-center my-4 max-w-6xl mx-auto w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) => (prev === 0 ? stills.length - 1 : (prev ?? 1) - 1))
                }
                aria-label="Previous image"
                className="absolute left-2 sm:left-4 z-20 w-12 h-12 rounded-full bg-black/80 hover:bg-white hover:text-black text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-2xl"
              >
                <ChevronLeft size={24} />
              </button>

              <img
                src={toMediaUrl(stills[lightboxIndex].image)}
                alt={stills[lightboxIndex].alt}
                loading="eager"
                decoding="async"
                className="max-h-[72vh] sm:max-h-[78vh] max-w-full object-contain rounded-xl shadow-2xl select-none"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) => (prev === stills.length - 1 ? 0 : (prev ?? 0) + 1))
                }
                aria-label="Next image"
                className="absolute right-2 sm:right-4 z-20 w-12 h-12 rounded-full bg-black/80 hover:bg-white hover:text-black text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-2xl"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Bottom Caption */}
            <div
              className="max-w-3xl mx-auto w-full text-center space-y-1.5 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xs sm:text-sm text-white/70 font-light font-sans">
                {stills[lightboxIndex].description}
              </p>
              <span className="text-[10px] font-mono text-white/40 block">
                Use Left &amp; Right arrows to navigate • Press Esc to close
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
