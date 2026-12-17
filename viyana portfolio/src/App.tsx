import { lazy, Suspense, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

/** Ensure filenames with spaces or parentheses encode safely for browser video/img tags. */
const toMediaUrl = (url?: string) => (url && url.startsWith('/') ? encodeURI(url) : url)
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Disc,
  Film,
  Headphones,
  LayoutGrid,
  Menu,
  Mic,
  Palette,
  Pause,
  Play,
  Plus,
  Send,
  Smartphone,
  Target,
  TrendingUp,
  Tv,
  UserRound,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import './App.css'

function Instagram({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

const MobileNavigation = lazy(() => import('./MobileNavigation'))

gsap.registerPlugin(ScrollTrigger)

type Project = {
  slug: string
  name: string
  category: string
  year: string
  description: string
  image: string
  imageAlt: string
  className: string
  video?: string
}

const projects: Project[] = [
  {
    slug: 'after-the-light',
    name: 'After the Light',
    category: 'Commercial Films',
    year: '2025',
    description: 'A cinematic study in movement, light, and the moments in between.',
    image: '/images/model-shoot/01-emerald-saree-model.jpg',
    imageAlt: 'A lone figure beneath a vivid dusk sky',
    className: 'project-tall',
    video: '/showreel-hero-4k.mp4',
  },
  {
    slug: 'form-and-feeling',
    name: 'Form & Feeling',
    category: 'Product Photography',
    year: '2025',
    description: 'A tactile portrait of objects made to be held onto.',
    image: '/images/product-shoot/01-melanex-serum.jpg',
    imageAlt: 'Thoughtfully arranged contemporary cosmetic packaging',
    className: 'project-wide',
    video: '/videos/product-chopping-board.mp4',
  },
  {
    slug: 'made-of-morning',
    name: 'Made of Morning',
    category: 'Brand Campaigns',
    year: '2024',
    description: 'Finding a little more room for the rituals that matter.',
    image: '/images/model-shoot/02-black-sequin-saree.jpg',
    imageAlt: 'Editorial model in black sequin saree',
    className: 'project-wide',
  },
]


function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuLoaded, setMenuLoaded] = useState(false)
  const location = useLocation()
  const links = [
    { label: 'About', href: '#about' },
    { label: 'Model shoot', href: '#model-shoot' },
    { label: 'Product shoot', href: '#product-shoot' },
    { label: 'Podcast shoot', href: '#podcast-shoot' },
    { label: 'Commercial ads', href: '#commercial-ads' },
    { label: 'Advertisement', href: '#advertisement-shoot' },
    { label: 'Graphic design', href: '#graphic-design' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: 'https://viyana.productions/contact' },
  ]

  useEffect(() => {
    setMenuOpen(false)
    if (location.hash) {
      requestAnimationFrame(() => {
        document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }, [location])

  return (
    <header className="site-header">
      <Link aria-label="Viyana Productions home" className="brand-logo-link" to="/">
        <img
          alt="Viyana Productions"
          className="brand-logo-img"
          height="44"
          src="/images/viyana-logo-dark.png"
          width="170"
        />
      </Link>
      
      <a className="header-cta" href="https://viyana.productions/contact">
        Start a project <ArrowUpRight size={15} strokeWidth={1.7} />
      </a>
      <button
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        className="menu-toggle"
        onClick={() => {
          setMenuLoaded(true)
          setMenuOpen((open) => !open)
        }}
        type="button"
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      {menuLoaded && (
        <Suspense fallback={null}>
          <MobileNavigation
            isOpen={menuOpen}
            links={links.map((link) => ({
              label: link.label,
              to: location.pathname === '/' ? link.href : `/${link.href}`,
            }))}
            onNavigate={() => setMenuOpen(false)}
          />
        </Suspense>
      )}
    </header>
  )
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-bullet" />{children}</p>
}

// Performance optimization: Defer loading offscreen videos until user scrolls near the section, and pause when out of viewport
function useNearViewport(targetRef: React.RefObject<Element | null>, rootMargin = '500px 0px') {
  const [isNear, setIsNear] = useState(false)

  useEffect(() => {
    const el = targetRef.current
    if (!el || isNear) return
    if (typeof IntersectionObserver === 'undefined') {
      setIsNear(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNear(true)
          observer.disconnect()
        }
      },
      { rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [targetRef, rootMargin, isNear])

  return isNear
}

// Performance optimization: Automatically pause video when scrolled out of viewport, play when visible
function useVideoInView(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  shouldPlay: boolean = true,
  isSourceReady: boolean = true
) {
  useEffect(() => {
    const video = videoRef.current
    if (!video || !isSourceReady || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (shouldPlay && video.paused) {
              video.play().catch(() => {})
            }
          } else {
            if (!video.paused) {
              video.pause()
            }
          }
        })
      },
      { threshold: 0.15 }
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [videoRef, shouldPlay, isSourceReady])
}

function Hero() {
  const [isHeroMuted, setIsHeroMuted] = useState(true)
  const [isHeroPlaying, setIsHeroPlaying] = useState(true)
  const heroVideoRef = useRef<HTMLVideoElement>(null)
  useVideoInView(heroVideoRef, isHeroPlaying)

  const toggleHeroPlay = () => {
    if (!heroVideoRef.current) return
    if (isHeroPlaying) {
      heroVideoRef.current.pause()
      setIsHeroPlaying(false)
    } else {
      heroVideoRef.current.play()
      setIsHeroPlaying(true)
    }
  }

  const toggleHeroMute = () => {
    if (!heroVideoRef.current) return
    heroVideoRef.current.muted = !isHeroMuted
    setIsHeroMuted(!isHeroMuted)
  }

  const cards = [
    {
      icon: <TrendingUp size={17} />,
      title: 'More Visibility',
      desc: 'Cinematic Direction',
    },
    {
      icon: <UserRound size={17} />,
      title: 'Model Shoots',
      desc: 'Portraits & Motion',
    },
    {
      icon: <Camera size={17} />,
      title: 'Product Shoots',
      desc: 'Tactile Precision',
    },
    {
      icon: <Award size={18} />,
      title: 'Better Growth',
      desc: 'Long-Term Impact',
    },
  ]

  return (
    <section className="hero" id="home">
      <div className="hero-split">
        {/* Left Side: Modern headline, content & 4 cards matching reference */}
        <div className="hero-content-side">
          <h1 className="hero-ref-title">
            Your Cinematic Media<br />
            Partner in <span className="hero-accent">Bangalore.</span>
          </h1>

          <p className="hero-ref-desc hidden md:block">
            Viyana Productions is an independent creative film and commercial production company in Bangalore that helps brands increase visual impact, create unforgettable model stories, and produce luxury product campaigns. We provide commercial films, editorial model shoots, product photography, creative direction, and high-end video production designed around measurable brand growth.
          </p>

          <div className="hero-ref-cards hidden md:grid">
            {cards.map((card) => (
              <div className="hero-ref-card" key={card.title}>
                <div className="hero-ref-icon">{card.icon}</div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>

          <div className="hero-ref-actions">
            <a className="hero-primary-btn" href="#model-shoot">
              Explore Model Shoot <ArrowUpRight size={15} />
            </a>
            <a className="hero-secondary-btn" href="#product-shoot">
              Product Shoot <ArrowDownRight size={15} />
            </a>
          </div>
        </div>

        {/* Right Side: Landing page video in curved modern container */}
        <div className="hero-video-side">
          <div className="hero-ref-video-wrap">
            <video
              aria-label="Cinematic production visual reel"
              autoPlay
              className="hero-ref-video"
              loop
              muted={isHeroMuted}
              playsInline
              poster="/images/video-thumbs/thumb-showreel-hero.jpg"
              preload="metadata"
              ref={heroVideoRef}
              src="/showreel-1080p-fast.mp4"
            />
            <div className="hero-image-shade" />

            <span className="hero-ref-video-tag">
              <span className="live-dot" /> 4K Showreel Film
            </span>

            <div className="hero-ref-controls">
              <button
                aria-label={isHeroMuted ? 'Unmute hero video' : 'Mute hero video'}
                className="hero-ref-pill"
                onClick={toggleHeroMute}
                type="button"
              >
                {isHeroMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
                <span>{isHeroMuted ? 'Unmute' : 'Mute'}</span>
              </button>
            </div>

            <button
              aria-label={isHeroPlaying ? 'Pause hero reel' : 'Play hero reel'}
              className="hero-ref-play"
              onClick={toggleHeroPlay}
              type="button"
            >
              {isHeroPlaying ? <Pause fill="currentColor" size={18} /> : <Play fill="currentColor" size={18} />}
            </button>

            <div className="hero-ref-caption-bar">
              <div>
                <strong>Viyana Productions</strong>
                <span>Bangalore Studio Master · 4K</span>
              </div>
              <span className="hero-ref-badge">Studio Master</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const modelShootVideos = [
  {
    id: 'film-showcase',
    title: 'Viyana Production Showcase',
    note: 'Fashion study · Studio & movement',
    badge: '01 / Master Film',
    src: '/viyana-production-final-video.mp4',
    poster: '/images/influencer-thumbs/inf-production.jpg',
    tag: 'Feature Film',
  },
  {
    id: 'commercial-reel',
    title: 'Commercial Campaign Reel',
    note: 'Brand & fashion story · 4K',
    badge: '02 / 4K Campaign',
    src: '/viyana-commercial-reel.mp4',
    poster: '/images/influencer-thumbs/inf-commercial.jpg',
    tag: 'Commercial Reel',
  },
  {
    id: 'creative-narrative',
    title: 'Creative Narrative Study',
    note: 'Cultural emotion · Visual rhythm',
    badge: '03 / Narrative Cut',
    src: '/viyana-ganesha.mp4',
    poster: '/images/video-thumbs/thumb-ganesha.jpg',
    tag: 'Creative Story',
  },
  {
    id: 'model-transition-output',
    title: 'Editorial Transformation Reel',
    note: 'Match-cut styling · 4K vertical',
    badge: '04 / Transition Cut',
    src: '/videos/TRANSITION OUTPUT.mp4',
    poster: '/images/model-shoot/thumbs/thumb-transition-output.jpg',
    tag: 'Transition Reel',
  },
]

type ModelShootImage = {
  id: string
  title: string
  category: string
  tag: string
  image: string
  alt: string
  description: string
  badge: string
}

const modelShootImages: ModelShootImage[] = [
  {
    id: 'model-dsc00896',
    title: 'Editorial Model Portrait 01',
    category: 'Editorial Portrait',
    tag: 'Fashion Editorial',
    badge: '01 / Editorial Master',
    image: '/images/model-shoot/Copy of DSC00896.JPG',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Precision studio lighting and natural expression captured in high-definition editorial portraiture.',
  },
  {
    id: 'model-dsc00933',
    title: 'Editorial Model Portrait 02',
    category: 'Editorial Portrait',
    tag: 'Fashion Editorial',
    badge: '02 / Editorial Master',
    image: '/images/model-shoot/Copy of DSC00933.JPG',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Refined key lighting accentuating styling and couture apparel aesthetics.',
  },
  {
    id: 'model-dsc00953',
    title: 'Editorial Model Portrait 03',
    category: 'Editorial Portrait',
    tag: 'Fashion Editorial',
    badge: '03 / Editorial Master',
    image: '/images/model-shoot/Copy of DSC00953.JPG',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Artful composition showcasing elegance, posture, and sophisticated color grading.',
  },
  {
    id: 'model-dsc01062',
    title: 'Editorial Model Portrait 04',
    category: 'Editorial Portrait',
    tag: 'Fashion Editorial',
    badge: '04 / Editorial Master',
    image: '/images/model-shoot/Copy of DSC01062.JPG',
    alt: 'Viyana Productions editorial model portrait',
    description: 'High-fashion model portfolio capture tailored for casting agencies and comp cards.',
  },
  {
    id: 'model-dsc01159',
    title: 'Editorial Model Portrait 05',
    category: 'Editorial Portrait',
    tag: 'Fashion Editorial',
    badge: '05 / Editorial Master',
    image: '/images/model-shoot/DSC01159.jpg',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Subtle rim lighting and calibrated studio tones highlighting authentic expression.',
  },
  {
    id: 'model-dsc01192',
    title: 'Editorial Model Portrait 06',
    category: 'Editorial Portrait',
    tag: 'Fashion Editorial',
    badge: '06 / Editorial Master',
    image: '/images/model-shoot/DSC01192.jpg',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Cinematic portraiture showcasing dramatic contrast and graceful styling.',
  },
  {
    id: 'model-dsc01726',
    title: 'Editorial Model Portrait 07',
    category: 'Contemporary',
    tag: 'Studio Lookbook',
    badge: '07 / Lookbook Series',
    image: '/images/model-shoot/DSC01726.jpg',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Modern styling and clean studio backdrop designed for fashion campaign showcases.',
  },
  {
    id: 'model-dsc017321',
    title: 'Editorial Model Portrait 08',
    category: 'Contemporary',
    tag: 'Studio Lookbook',
    badge: '08 / Lookbook Series',
    image: '/images/model-shoot/DSC017321.jpg',
    alt: 'Viyana Productions editorial model portrait',
    description: 'High-resolution detail capturing fabric flow, texture, and polished studio balance.',
  },
  {
    id: 'model-dsc01762',
    title: 'Editorial Model Portrait 09',
    category: 'Contemporary',
    tag: 'Studio Lookbook',
    badge: '09 / Lookbook Series',
    image: '/images/model-shoot/DSC01762.JPG',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Dynamic pose and artistic framing bringing personality and presence into sharp focus.',
  },
  {
    id: 'model-dsc01768',
    title: 'Editorial Model Portrait 10',
    category: 'Contemporary',
    tag: 'Studio Lookbook',
    badge: '10 / Lookbook Series',
    image: '/images/model-shoot/DSC01768.JPG',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Polished lighting setup and authentic model poise for high-end lookbook production.',
  },
  {
    id: 'model-dsc01781',
    title: 'Editorial Model Portrait 11',
    category: 'Contemporary',
    tag: 'Studio Lookbook',
    badge: '11 / Lookbook Series',
    image: '/images/model-shoot/DSC01781.JPG',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Sculpted lighting accentuating bone structure, makeup artistry, and outfit details.',
  },
  {
    id: 'model-dsc01795',
    title: 'Editorial Model Portrait 12',
    category: 'Contemporary',
    tag: 'Studio Lookbook',
    badge: '12 / Lookbook Series',
    image: '/images/model-shoot/DSC01795.JPG',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Contemporary aesthetic with balanced shadows and luminous studio depth.',
  },
  {
    id: 'model-dsc01960',
    title: 'Editorial Model Portrait 13',
    category: 'Contemporary',
    tag: 'Studio Lookbook',
    badge: '13 / Lookbook Series',
    image: '/images/model-shoot/DSC01960.JPG',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Striking gaze and elegant styling highlighting agency portfolio presentation.',
  },
  {
    id: 'model-dsc02010',
    title: 'Editorial Model Portrait 14',
    category: 'Contemporary',
    tag: 'Studio Lookbook',
    badge: '14 / Lookbook Series',
    image: '/images/model-shoot/DSC02010.JPG',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Vibrant studio energy and precision focus on model features and apparel styling.',
  },
  {
    id: 'model-dsc06200',
    title: 'Editorial Model Portrait 15',
    category: 'Heritage Saree',
    tag: 'Ethnic & Festive',
    badge: '15 / Ethnic Master',
    image: '/images/model-shoot/DSC06200 .jpg',
    alt: 'Viyana Productions ethnic model portrait',
    description: 'Traditional styling and rich textile textures captured with warm ambient studio lighting.',
  },
  {
    id: 'model-dsc06225',
    title: 'Editorial Model Portrait 16',
    category: 'Heritage Saree',
    tag: 'Ethnic & Festive',
    badge: '16 / Ethnic Master',
    image: '/images/model-shoot/DSC06225.jpg',
    alt: 'Viyana Productions ethnic model portrait',
    description: 'Intricate ethnic attire and graceful expressions crafted for bridal and designer portfolios.',
  },
  {
    id: 'model-dsc06225-copy',
    title: 'Editorial Model Portrait 17',
    category: 'Heritage Saree',
    tag: 'Ethnic & Festive',
    badge: '17 / Ethnic Master',
    image: '/images/model-shoot/DSC06225 copy.jpg',
    alt: 'Viyana Productions ethnic model portrait',
    description: 'Handcrafted jewellery details and soft directional fill creating timeless ethnic portraits.',
  },
  {
    id: 'model-dsc06273',
    title: 'Editorial Model Portrait 18',
    category: 'Heritage Saree',
    tag: 'Ethnic & Festive',
    badge: '18 / Ethnic Master',
    image: '/images/model-shoot/DSC06273 .jpg',
    alt: 'Viyana Productions ethnic model portrait',
    description: 'Delicate handloom drapes and warm golden undertones celebrating cultural grace.',
  },
  {
    id: 'model-dsc06285',
    title: 'Editorial Model Portrait 19',
    category: 'Heritage Saree',
    tag: 'Ethnic & Festive',
    badge: '19 / Ethnic Master',
    image: '/images/model-shoot/DSC06285.jpg',
    alt: 'Viyana Productions ethnic model portrait',
    description: 'Sophisticated festive styling and radiant studio illumination.',
  },
  {
    id: 'model-dsc06307',
    title: 'Editorial Model Portrait 20',
    category: 'Heritage Saree',
    tag: 'Ethnic & Festive',
    badge: '20 / Ethnic Master',
    image: '/images/model-shoot/DSC06307.jpg',
    alt: 'Viyana Productions ethnic model portrait',
    description: 'Charming posture and exquisite costume textures highlighted with high-definition clarity.',
  },
  {
    id: 'model-img0656',
    title: 'Editorial Model Portrait 21',
    category: 'Editorial Portrait',
    tag: 'Fashion Editorial',
    badge: '21 / Editorial Master',
    image: '/images/model-shoot/IMG_0656 .jpg',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Couture styling, sculpted strobes, and natural model expression.',
  },
  {
    id: 'model-img0718',
    title: 'Editorial Model Portrait 22',
    category: 'Editorial Portrait',
    tag: 'Fashion Editorial',
    badge: '22 / Editorial Master',
    image: '/images/model-shoot/IMG_0718.jpg',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Clean modern aesthetic tailored for commercial campaigns and magazine spreads.',
  },
  {
    id: 'model-img0728',
    title: 'Editorial Model Portrait 23',
    category: 'Editorial Portrait',
    tag: 'Fashion Editorial',
    badge: '23 / Editorial Master',
    image: '/images/model-shoot/IMG_0728 .jpg',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Subtle motion and effortless poise framed with cinema-grade prime lenses.',
  },
  {
    id: 'model-img0738',
    title: 'Editorial Model Portrait 24',
    category: 'Editorial Portrait',
    tag: 'Fashion Editorial',
    badge: '24 / Editorial Master',
    image: '/images/model-shoot/IMG_0738 .jpg',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Refined contrast and nuanced skin tones showcasing versatile talent.',
  },
  {
    id: 'model-img0738-copy',
    title: 'Editorial Model Portrait 25',
    category: 'Editorial Portrait',
    tag: 'Fashion Editorial',
    badge: '25 / Editorial Master',
    image: '/images/model-shoot/IMG_0738  copy.jpg',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Sophisticated angle and controlled gradient backdrop for high-impact portfolios.',
  },
  {
    id: 'model-img0833',
    title: 'Editorial Model Portrait 26',
    category: 'Editorial Portrait',
    tag: 'Fashion Editorial',
    badge: '26 / Editorial Master',
    image: '/images/model-shoot/IMG_0833.jpg',
    alt: 'Viyana Productions editorial model portrait',
    description: 'Striking silhouette and expressive facial profile captured with flawless precision.',
  },
]

function ModelShoot() {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0)
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)
  const [activeFilter, setActiveFilter] = useState('All')
  const [modelLightboxIndex, setModelLightboxIndex] = useState<number | null>(null)

  const activeVideo = modelShootVideos[activeVideoIndex]
  const sectionRef = useRef<HTMLElement>(null)
  const mainVideoRef = useRef<HTMLVideoElement>(null)
  const modelSliderRef = useRef<HTMLDivElement>(null)
  const isNearSection = useNearViewport(sectionRef)
  useVideoInView(mainVideoRef, isPlaying, isNearSection)

  const handlePrev = () => {
    setActiveVideoIndex((prev) => (prev === 0 ? modelShootVideos.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveVideoIndex((prev) => (prev === modelShootVideos.length - 1 ? 0 : prev + 1))
  }

  const togglePlay = () => {
    if (!mainVideoRef.current) return
    if (isPlaying) {
      mainVideoRef.current.pause()
      setIsPlaying(false)
    } else {
      mainVideoRef.current.play()
      setIsPlaying(true)
    }
  }

  const toggleMute = () => {
    if (!mainVideoRef.current) return
    mainVideoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  useEffect(() => {
    if (isNearSection && mainVideoRef.current) {
      mainVideoRef.current.currentTime = 0
      mainVideoRef.current.play().then(() => setIsPlaying(true)).catch(() => {})
    }
  }, [activeVideoIndex, isNearSection])

  const scrollModelSlider = (direction: 'prev' | 'next') => {
    if (!modelSliderRef.current) return
    const container = modelSliderRef.current
    const card = container.querySelector<HTMLElement>('.model-shot-slide')
    const step = card ? card.offsetWidth + 22 : 340
    const maxScroll = container.scrollWidth - container.clientWidth

    if (direction === 'next') {
      if (container.scrollLeft + step >= maxScroll - 15) {
        container.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        container.scrollBy({ left: step, behavior: 'smooth' })
      }
    } else {
      if (container.scrollLeft <= 15) {
        container.scrollTo({ left: maxScroll, behavior: 'smooth' })
      } else {
        container.scrollBy({ left: -step, behavior: 'smooth' })
      }
    }
  }

  const filteredModelImages = activeFilter === 'All'
    ? modelShootImages
    : modelShootImages.filter((m) => m.category === activeFilter)

  const handleModelLightboxPrev = () => {
    if (modelLightboxIndex === null) return
    setModelLightboxIndex((prev) => (prev === 0 ? modelShootImages.length - 1 : (prev ?? 1) - 1))
  }

  const handleModelLightboxNext = () => {
    if (modelLightboxIndex === null) return
    setModelLightboxIndex((prev) => (prev === modelShootImages.length - 1 ? 0 : (prev ?? 0) + 1))
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modelLightboxIndex === null) return
      if (e.key === 'Escape') setModelLightboxIndex(null)
      if (e.key === 'ArrowLeft') handleModelLightboxPrev()
      if (e.key === 'ArrowRight') handleModelLightboxNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [modelLightboxIndex])

  return (
    <section className="model-shoot section-pad" id="model-shoot" ref={sectionRef}>
      <div className="model-shoot-heading" data-reveal>
        <div>
          <Eyebrow>Model shoot · Portraits &amp; movement</Eyebrow>
          <h2 className="section-title">Model Shoot <em>Work.</em></h2>
        </div>
        <p className="section-note">Portraits with personality, beauty with a point of view.<br />A model shoot made to feel human, confident and full of life.</p>
      </div>

      <div className="model-shoot-layout">
        <figure className="model-film" data-reveal>
          <div className="model-film-container">
            <video
              aria-label={activeVideo.title}
              className="model-main-video"
              key={activeVideo.src}
              loop
              muted={isMuted}
              playsInline
              poster={toMediaUrl(activeVideo.poster)}
              preload={isNearSection ? 'metadata' : 'none'}
              ref={mainVideoRef}
              src={isNearSection ? toMediaUrl(activeVideo.src) : undefined}
            />
            <div className="model-film-tag">
              <span className="live-dot" />
              <span>{activeVideo.tag} · {activeVideo.badge}</span>
            </div>

            {/* Quick Floating Previous & Next Buttons */}
            <button
              aria-label="Previous video"
              className="model-video-arrow model-video-prev"
              onClick={handlePrev}
              type="button"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              aria-label="Next video"
              className="model-video-arrow model-video-next"
              onClick={handleNext}
              type="button"
            >
              <ChevronRight size={22} />
            </button>

            {/* In-video quick mute & play controls */}
            <div className="model-video-actions">
              <button
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="model-video-pill"
                onClick={toggleMute}
                type="button"
              >
                {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
                <span>{isMuted ? 'Unmute' : 'Mute'}</span>
              </button>
              <button
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="model-video-pill"
                onClick={togglePlay}
                type="button"
              >
                {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
            </div>
          </div>

          <figcaption className="model-film-caption">
            <div className="model-film-caption-main">
              <span className="model-film-caption-num">0{activeVideoIndex + 1} / 0{modelShootVideos.length} · {activeVideo.badge}</span>
              <strong className="model-film-title">{activeVideo.title}</strong>
              <span className="model-film-sub">{activeVideo.note}</span>
            </div>
            <div className="model-film-caption-tags">
              <span className="model-film-tag-pill">{activeVideo.tag}</span>
            </div>
          </figcaption>
        </figure>

        <div className="model-shoot-copy" data-reveal>
          <div className="model-shoot-copy-header">
            <span className="model-shoot-mark">V / 02</span>
            <span className="model-shoot-chapter">CINEMA PORTRAITURE</span>
          </div>
          <p className="model-shoot-quote">Honest expressions. Easy movement. Light that lets every detail breathe.</p>
          <div className="model-shoot-meta">
            <span className="model-shoot-credit">Portraits and campaign films<br />by Viyana Productions</span>
            <div className="model-reel-selector">
              <span className="selector-label">Cycle Films:</span>
              <div className="selector-buttons">
                {modelShootVideos.map((video, idx) => (
                  <button
                    aria-label={`Select ${video.title}`}
                    className={`selector-btn ${activeVideoIndex === idx ? 'active' : ''}`}
                    key={video.id}
                    onClick={() => setActiveVideoIndex(idx)}
                    type="button"
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Model Shoot Stills & Portraits */}
      <div className="model-stills-section" data-reveal>
        <div className="model-stills-controls-bar">
          <div className="model-stills-meta">
            <span className="model-shoot-index">Editorial Stills &amp; Portraits · 01 — {modelShootImages.length}</span>
            <p className="model-stills-desc">
              From handloom emerald silks and antique temple gold to high-fashion lookbooks and contemporary studio styling, every portrait captures human presence with cinema precision.
            </p>
          </div>

          <div className="model-stills-actions">
            <div className="model-category-filters">
              {['All', 'Editorial Portrait', 'Contemporary', 'Heritage Saree'].map((filter) => (
                <button
                  className={`model-filter-chip ${activeFilter === filter ? 'active' : ''}`}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  type="button"
                >
                  {filter === 'All' ? `All (${modelShootImages.length})` : filter}
                </button>
              ))}
            </div>

            {/* Previous and Next Navigation Buttons for Model Shoot Stills */}
            <div className="model-slider-nav-btns">
              <button
                aria-label="Previous model photo"
                className="model-slider-btn"
                onClick={() => scrollModelSlider('prev')}
                type="button"
              >
                <ChevronLeft size={16} />
                <span>Previous</span>
              </button>
              <button
                aria-label="Next model photo"
                className="model-slider-btn"
                onClick={() => scrollModelSlider('next')}
                type="button"
              >
                <span>Next</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* One-Line Horizontal Slider Track with Edge Arrows */}
        <div className="model-slider-wrapper">
          <button
            aria-label="Previous model image"
            className="model-carousel-arrow model-carousel-prev"
            onClick={() => scrollModelSlider('prev')}
            type="button"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            aria-label="Next model image"
            className="model-carousel-arrow model-carousel-next"
            onClick={() => scrollModelSlider('next')}
            type="button"
          >
            <ChevronRight size={22} />
          </button>

          <div className="model-slider-track" ref={modelSliderRef}>
            {filteredModelImages.map((item) => {
              const originalIndex = modelShootImages.findIndex((p) => p.id === item.id)
              return (
                <figure
                  className={`model-shot-slide model-shot-${originalIndex + 1}`}
                  key={item.id}
                  onClick={() => setModelLightboxIndex(originalIndex)}
                >
                  <div className="model-shot-image">
                    <img
                      alt={item.alt}
                      decoding="async"
                      loading={isNearSection ? 'eager' : 'lazy'}
                      src={toMediaUrl(item.image)}
                    />
                    <span className="model-shot-number">0{originalIndex + 1}</span>
                    <span className="model-shot-badge">{item.badge}</span>
                    <span className="model-shot-zoom">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </figure>
              )
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {modelLightboxIndex !== null && (
        <div className="product-lightbox-overlay" onClick={() => setModelLightboxIndex(null)}>
          <div className="product-lightbox-modal" onClick={(e) => e.stopPropagation()}>
            <button
              aria-label="Close lightbox"
              className="lightbox-close-btn"
              onClick={() => setModelLightboxIndex(null)}
              type="button"
            >
              <X size={20} />
            </button>

            <button
              aria-label="Previous photo"
              className="lightbox-nav-arrow lightbox-prev"
              onClick={handleModelLightboxPrev}
              type="button"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="lightbox-image-container">
              <img
                alt={modelShootImages[modelLightboxIndex].alt}
                className="lightbox-main-img"
                decoding="async"
                loading="eager"
                src={toMediaUrl(modelShootImages[modelLightboxIndex].image)}
              />
            </div>

            <button
              aria-label="Next photo"
              className="lightbox-nav-arrow lightbox-next"
              onClick={handleModelLightboxNext}
              type="button"
            >
              <ChevronRight size={22} />
            </button>

            <div className="lightbox-info-bar">
              <div className="lightbox-details">
                <span className="lightbox-count">
                  0{modelLightboxIndex + 1} / 0{modelShootImages.length} · {modelShootImages[modelLightboxIndex].badge}
                </span>
                <h3>{modelShootImages[modelLightboxIndex].title}</h3>
                <p>{modelShootImages[modelLightboxIndex].description}</p>
              </div>

              <div className="lightbox-thumbnails">
                {modelShootImages.map((m, idx) => (
                  <button
                    aria-label={`View photo ${idx + 1}`}
                    className={`lightbox-thumb-btn ${modelLightboxIndex === idx ? 'active' : ''}`}
                    key={m.id}
                    onClick={() => setModelLightboxIndex(idx)}
                    type="button"
                  >
                    <img alt="" src={m.image} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

const productShootImages = [
  {
    name: 'Commercial Product Studio Still 01',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/1 copy (1).jpg',
    alt: 'Commercial Product Studio Still 01',
    description: 'Clean commercial product studio photography with calibrated lighting.',
  },
  {
    name: 'Commercial Product Studio Still 02',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/2 copy.jpg',
    alt: 'Commercial Product Studio Still 02',
    description: 'High-precision product lighting and crisp surface reflection.',
  },
  {
    name: 'Commercial Product Studio Still 03',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/3 copy (1).jpg',
    alt: 'Commercial Product Studio Still 03',
    description: 'Macro focus on fine product contours and texture.',
  },
  {
    name: 'Commercial Product Studio Still 04',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/4 copy.jpg',
    alt: 'Commercial Product Studio Still 04',
    description: 'Sleek studio angle and controlled highlights.',
  },
  {
    name: 'Commercial Product Studio Still 05',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/5 copy.jpg',
    alt: 'Commercial Product Studio Still 05',
    description: 'Commercial product staging with clean studio contrast.',
  },
  {
    name: 'Commercial Product Studio Still 06',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/6 copy.jpg',
    alt: 'Commercial Product Studio Still 06',
    description: 'Artful composition showcasing fine product details.',
  },
  {
    name: 'Commercial Product Studio Still 07',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/7 (1).jpg',
    alt: 'Commercial Product Studio Still 07',
    description: 'High-end studio strobe capture and balanced illumination.',
  },
  {
    name: 'Commercial Product Studio Still 08',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/8.jpg',
    alt: 'Commercial Product Studio Still 08',
    description: 'Razor-sharp focus on premium product materials.',
  },
  {
    name: 'Commercial Product Studio Still 09',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/9.jpg',
    alt: 'Commercial Product Studio Still 09',
    description: 'Minimalist studio presentation for e-commerce and campaigns.',
  },
  {
    name: 'Commercial Product Studio Still 10',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/01.jpg',
    alt: 'Commercial Product Studio Still 01',
    description: 'Clean commercial product studio photography with calibrated lighting.',
  },
  {
    name: 'Commercial Product Studio Still 02',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1400.jpg',
    alt: 'Commercial Product Studio Still 02',
    description: 'High-precision product lighting and crisp surface reflection.',
  },
  {
    name: 'Commercial Product Studio Still 03',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1417.jpg',
    alt: 'Commercial Product Studio Still 03',
    description: 'Macro focus on fine product contours and texture.',
  },
  {
    name: 'Commercial Product Studio Still 04',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1425.jpg',
    alt: 'Commercial Product Studio Still 04',
    description: 'Sleek studio angle and controlled highlights.',
  },
  {
    name: 'Commercial Product Studio Still 05',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1406.jpg',
    alt: 'Commercial Product Studio Still 05',
    description: 'Commercial product staging with clean studio contrast.',
  },
  {
    name: 'Commercial Product Studio Still 06',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1410.jpg',
    alt: 'Commercial Product Studio Still 06',
    description: 'Artful composition showcasing fine product details.',
  },
  {
    name: 'Commercial Product Studio Still 07',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1434 .jpg',
    alt: 'Commercial Product Studio Still 07',
    description: 'High-end studio strobe capture and balanced illumination.',
  },
  {
    name: 'Commercial Product Studio Still 08',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1440 .jpg',
    alt: 'Commercial Product Studio Still 08',
    description: 'Razor-sharp focus on premium product materials.',
  },
  {
    name: 'Commercial Product Studio Still 09',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1452 .jpg',
    alt: 'Commercial Product Studio Still 09',
    description: 'Minimalist studio presentation for e-commerce and campaigns.',
  },
  {
    name: 'Commercial Product Studio Still 10',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1459 .jpg',
    alt: 'Commercial Product Studio Still 10',
    description: 'Sensorial framing highlighting form and finish.',
  },
  {
    name: 'Commercial Product Studio Still 11',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1463 .jpg',
    alt: 'Commercial Product Studio Still 11',
    description: 'Architectural studio lighting and pristine reflection.',
  },
  {
    name: 'Commercial Product Studio Still 12',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1476 .jpg',
    alt: 'Commercial Product Studio Still 12',
    description: 'Vibrant product still crafted for digital marketing.',
  },
  {
    name: 'Commercial Product Studio Still 13',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1483 .jpg',
    alt: 'Commercial Product Studio Still 13',
    description: 'Close-up macro study of fine industrial design.',
  },
  {
    name: 'Commercial Product Studio Still 14',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1492.jpg',
    alt: 'Commercial Product Studio Still 14',
    description: 'Dynamic studio angle with depth of field.',
  },
  {
    name: 'Commercial Product Studio Still 15',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1386 .jpg',
    alt: 'Commercial Product Studio Still 15',
    description: 'Crisp commercial product portrait with smooth shadows.',
  },
  {
    name: 'Commercial Product Studio Still 16',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1393 copy.jpg',
    alt: 'Commercial Product Studio Still 16',
    description: 'Editorial product styling and pristine background.',
  },
  {
    name: 'Commercial Product Studio Still 17',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1397 11.jpg',
    alt: 'Commercial Product Studio Still 17',
    description: 'Balanced studio lighting showcasing authentic colors.',
  },
  {
    name: 'Commercial Product Studio Still 18',
    type: 'Product · Studio Still',
    category: 'Product',
    image: '/images/product-shoot/IMG_1397 copy.jpg',
    alt: 'Commercial Product Studio Still 18',
    description: 'Clean packshot composition for high-converting stores.',
  },
  {
    name: 'Dewexa Dermal Bio Cloud Cream — Podium & Packaging',
    type: 'Moisturizer · 50 g',
    category: 'Cream',
    image: '/images/product-shoot/dewexa-biocloud-cream-podium.jpg',
    alt: 'Dermera Dewexa Dermal Bio Cloud Cream jar with crimson luxury box on studio podium',
    description: 'Polished gold metallic lid paired with textured crimson red carton on studio pedestal.',
  },
  {
    name: 'Heritage Temple Gold Necklace & Chessboard Study',
    type: 'Fine Jewellery · Antique Gold',
    category: 'Jewellery',
    image: '/images/product-shoot/07-antique-gold-necklace-chess.jpg',
    alt: 'Intricate handcrafted antique temple gold necklace and jhumka earrings set against wooden chessboard',
    description: 'Rich warm temple gold with handcrafted filigree and ruby bead accents, staged across a rustic chessboard with royal chess pieces.',
  },
  {
    name: 'Genex Advanced PDRN+ Revitalizing Serum',
    type: 'Serum · 30 ml',
    category: 'Serum',
    image: '/images/product-shoot/genex-pdrn-serum-ribbons.jpg',
    alt: 'Dermera Genex Advanced PDRN+ Revitalizing face serum bottle with pink liquid ribbons',
    description: 'Frosted glass dispenser enveloped in dynamic swirling pink serum ribbons and ambient droplets.',
  },
  {
    name: 'Artisanal Gold Filigree Jhumkas with Sapphire Beads',
    type: 'Earrings · Bridal & Festive',
    category: 'Jewellery',
    image: '/images/product-shoot/08-filigree-jhumkas-blue-beads.jpg',
    alt: 'Gold filigree jhumka earrings with deep blue droplet beads suspended against architectural lattice',
    description: 'Intricate jaali dome work adorned with royal blue droplet beads, highlighting delicate gold metallurgy against clean architectural contrast.',
  },
  {
    name: 'Luminex Luminous Face Wash — Foaming Lather In-Hand',
    type: 'Cleanser · 100 ml',
    category: 'Cleanser',
    image: '/images/product-shoot/luminex-facewash-foam-hand.jpg',
    alt: 'Dermera Luminex luminous face wash tube in hand with rich cleansing lather',
    description: 'Matte black tube nestled in rich cloud-like cleansing lather against a fresh studio backdrop.',
  },
  {
    name: 'Peacock Motif Antique Gold Studs — Parisian Accent',
    type: 'Earrings · Heritage Craft',
    category: 'Jewellery',
    image: '/images/product-shoot/09-peacock-gold-earrings-eiffel.jpg',
    alt: 'Peacock motif antique gold stud earrings with ruby stones mounted on bronze Eiffel tower',
    description: 'Traditional Mayura peacock carvings with ruby eyes mounted on a Parisian bronze spire, blending heritage craftsmanship with contemporary concept.',
  },
  {
    name: 'Dewexa Dermal Bio Cloud Cream — Zero-Gravity Bubbles',
    type: 'Moisturizer · 50 g',
    category: 'Cream',
    image: '/images/product-shoot/dewexa-biocloud-cream-bubbles.jpg',
    alt: 'Dermera Dewexa Dermal Bio Cloud Cream floating with crystalline bubbles on soft azure blue',
    description: 'Weightless zero-gravity suspension surrounded by crystalline water spheres on soft azure blue backdrop.',
  },
  {
    name: 'Sculptural Antique Gold Bangles — Contrast Composition',
    type: 'Bangles · Luxury Editorial',
    category: 'Jewellery',
    image: '/images/product-shoot/10-antique-gold-bangles-sculptural.jpg',
    alt: 'Ornate antique gold bangles displayed on matte black mannequin hands breaking through white seamless paper',
    description: 'High-contrast studio editorial featuring antique gold floral kadas held by matte black sculptural hands emerging from torn white paper.',
  },
  {
    name: 'Primex Dermal Repair Toner Cum Face Serum — Silhouette Study',
    type: 'Serum · 30 ml',
    category: 'Serum',
    image: '/images/product-shoot/primex-toner-serum-silhouette.jpg',
    alt: 'Dermera Primex Dermal Repair Toner Serum floating with silhouette hands behind scrim',
    description: 'Conceptual editorial installation with floating golden elixir surrounded by ethereal shadowy hands behind diffused silk scrim.',
  },
  {
    name: 'Pearl Butterfly Fine Gold Chain — Nest Installation',
    type: 'Neckwear · Minimalist Luxury',
    category: 'Jewellery',
    image: '/images/product-shoot/11-pearl-butterfly-gold-chain-nest.jpg',
    alt: 'Delicate gold link chain with sculpted pearl butterflies draped over porcelain egg in straw nest',
    description: 'Organic conceptual still life featuring iridescent mother-of-pearl butterflies on a fine gold chain, delicately draped over an egg in a natural twig nest.',
  },
  {
    name: 'Luminex Luminous Face Wash — Botanical Moisture & Dewdrop',
    type: 'Cleanser · 100 ml',
    category: 'Cleanser',
    image: '/images/product-shoot/luminex-facewash-botanical-dew.jpg',
    alt: 'Dermera Luminex face wash tube resting on foam with fresh green leaves and dew drops',
    description: 'Resting on dense white cleansing foam framed by dew-kissed betel leaves on organic green set.',
  },
  {
    name: 'Luminex Luminous Face Wash — Golden Gel Texture Pour',
    type: 'Cleanser · 100 ml',
    category: 'Cleanser',
    image: '/images/product-shoot/luminex-facewash-gel-pour.jpg',
    alt: 'Dermera Luminex face wash dispensing viscous golden cleansing gel into hand',
    description: 'Sensorial dispensing action capturing golden amber cleansing gel streaming into open palm on peach backdrop.',
  },
  {
    name: 'Dermera Luxury Clinical Formulation & Dropper Composition',
    type: 'Formulation · 50 ml',
    category: 'Skincare',
    image: '/images/product-shoot/06-luxury-skincare-composition.jpg',
    alt: 'High-end clinical skincare dropper and bottle composition with crisp studio highlights',
    description: 'Precision laboratory lighting accentuating crystal-clear dropper pipette, liquid refraction, and luxury medical-grade cosmetic finishes.',
  },
  {
    name: 'Dermera Cellular Repair Essence — Monochromatic Studio Still',
    type: 'Essence · 100 ml',
    category: 'Skincare',
    image: '/images/product-shoot/07-dermal-repair-studio.jpg',
    alt: 'Dermera Cellular Repair Essence bottle on matte studio pedestal with dramatic edge light',
    description: 'Sleek sculptural bottle geometry framed with controlled gradient softbox lighting and rich organic reflections.',
  },
  {
    name: 'Luminex Luminous Face Wash — Dynamic Splash & Active Cleanse',
    type: 'Cleanser · 100 ml',
    category: 'Cleanser',
    image: '/images/product-shoot/luminex-facewash-splash-active.jpg',
    alt: 'Dermera Luminex face wash tube surrounded by dynamic high-speed water splash droplets',
    description: 'High-speed strobe capture freezing micro-droplets and fluid splash movement around the matte black cleanser tube.',
  },
  {
    name: 'Melanex Intensive Complexion Elixir — Macro Dropper Study',
    type: 'Serum · 30 ml',
    category: 'Serum',
    image: '/images/product-shoot/melanex-complexion-elixir-dropper.jpg',
    alt: 'Macro photography of golden serum dropper suspended with glistening droplet over luxury packaging',
    description: 'Macro optical magnification capturing surface tension on golden serum bead against soft amber studio ambiance.',
  },
  {
    name: 'Genex Advanced PDRN+ Serum — Precision Dispenser & Texture',
    type: 'Serum · 30 ml',
    category: 'Serum',
    image: '/images/product-shoot/genex-pdrn-serum-macro-detail.jpg',
    alt: 'Close-up macro detail of Genex PDRN+ serum pump and embossed metallic bottle finish',
    description: 'Tactile industrial design study showcasing pristine nozzle tolerances, micro-engraved lettering, and silky serum texture.',
  },
  {
    name: 'Spiculex Dermal Infusion System — Architectural Stone Podium',
    type: 'Treatment · 50 ml',
    category: 'Skincare',
    image: '/images/product-shoot/spiculex-dermal-infusion-podium.jpg',
    alt: 'Spiculex dermal skincare bottle resting on travertine stone pedestal with warm architectural light',
    description: 'Warm travertine stone textures, organic shadows, and premium packaging alignment designed for luxury e-commerce conversion.',
  },
]

type ProductVideo = {
  id: string
  title: string
  tag: string
  category: string
  src: string
  badge: string
  description: string
  poster?: string
  url?: string
}

const productShootVideos: ProductVideo[] = [
  {
    id: 'product-makeup-reel',
    title: 'Luxury Cosmetics & Beauty Editorial Commercial',
    tag: 'Beauty & Cosmetics',
    category: 'Cosmetics',
    src: '/videos/makeup reel.mp4',
    badge: '01 / Beauty Film',
    description: 'High-definition beauty and cosmetic commercial featuring tactile texture shots, studio rim lighting, and sleek brand pacing.',
    poster: '/images/product-shoot/thumbs/thumb-makeup-reel.jpg',
  },
  {
    id: 'product-gifting-reel',
    title: 'Curated Luxury Gifting & Packaging Showcase',
    tag: 'Gifting Campaign',
    category: 'Packaging & Gifts',
    src: '/videos/gifting.mp4',
    badge: '02 / Gifting Film',
    description: 'Warm studio illumination and unboxing storytelling highlighting curated luxury gift sets, ribbons, and tactile product finishes.',
    poster: '/images/product-shoot/thumbs/thumb-gifting.jpg',
  },
  {
    id: 'product-model-campaign',
    title: 'Lifestyle Product & Model Campaign Motion',
    tag: 'Lifestyle Film',
    category: 'Commercial Ads',
    src: '/videos/model 5.mp4',
    badge: '03 / Campaign Reel',
    description: 'Seamless integration of talent and flagship product showcasing real-world styling, natural light transitions, and editorial motion.',
    poster: '/images/product-shoot/thumbs/thumb-model-5.jpg',
  },
  {
    id: 'product-studio-showcase',
    title: 'Signature Studio Product Cinema Master',
    tag: 'Product Cinema',
    category: 'Studio Motion',
    src: '/videos/444 (1).mp4',
    badge: '04 / Studio Master',
    description: 'Precision camera movement, crisp silhouette reflections, and dynamic studio framing engineered for high-converting digital ads.',
    poster: '/images/product-shoot/thumbs/thumb-444.jpg',
  },
  {
    id: 'jewellery-bts-production',
    title: 'Behind The Scenes — Luxury Jewellery Production Breakdown',
    tag: 'BTS Breakdown',
    category: 'Behind The Scenes',
    src: '/videos/product-jewellery-behind-the-scenes.mp4',
    badge: '05 / BTS Studio Shoot',
    description: 'Exclusive behind-the-scenes breakdown showing creative lighting, paper-tear styling, and mannequin shoot precision in Bangalore.',
    poster: '/images/product-shoot/thumbs/thumb-jewellery-bts.jpg',
    url: 'https://www.instagram.com/reel/DdlycB7Dn08/',
  },
  {
    id: 'jewellery-oole-commercial',
    title: 'Oole Style Everyday — Fine Jewellery Commercial Reel',
    tag: 'Jewellery Reel',
    category: 'Fine Jewellery',
    src: '/videos/product-jewellery-oole-commercial.mp4',
    badge: '06 / Jewellery Reel',
    description: 'Artisanal jewellery cinematography, organic egg nest installation, and luxury macro ring details.',
    poster: '/images/product-shoot/thumbs/thumb-jewellery-oole.jpg',
    url: 'https://www.instagram.com/reel/DdZHtpjB3kZ/',
  },
  {
    id: 'chopping-board',
    title: 'Precision Craft & Kitchenware — Chopping Board Commercial',
    tag: 'Commercial Film',
    category: 'Commercial Ads',
    src: '/videos/product-chopping-board.mp4',
    badge: '07 / Chopping Board Film',
    description: 'Dynamic studio lighting, rich organic wood textures, and tactile commercial motion captured for premium kitchenware.',
    poster: '/images/product-shoot/thumbs/thumb-chopping-board.jpg',
    url: 'https://www.instagram.com/reel/DfrvPj9vjAA/?lqvp=bHc2bWVjcnR6Y3Y3',
  },
  {
    id: 'product-heritage-bangle-reel',
    title: 'Antique Temple Jewellery — Gold Bangle Commercial',
    tag: 'Heritage Jewellery',
    category: 'Fine Jewellery',
    src: '/videos/product-viyana-commercial-reel.mp4',
    badge: '08 / Heritage Jewellery',
    description: 'Warm golden rim lighting and macro jewellery cinematography highlighting handcrafted temple gold bangles on carved heritage surfaces.',
    poster: '/images/product-shoot/thumbs/thumb-viyana-commercial.jpg',
  },
]

interface InfluencerNativeReel {
  isNative: true
  id: string
  videoSrc: string
  poster?: string
  title: string
  tag: string
  badge: string
  url?: string
}

const productReels: InfluencerNativeReel[] = [
  {
    isNative: true,
    id: 'product-reel-makeup',
    videoSrc: '/videos/makeup reel.mp4',
    poster: '/images/product-shoot/thumbs/thumb-makeup-reel.jpg',
    title: 'Luxury Cosmetics & Beauty Editorial Commercial',
    tag: 'Beauty Reel',
    badge: '01 / Beauty Reel',
  },
  {
    isNative: true,
    id: 'product-reel-gifting',
    videoSrc: '/videos/gifting.mp4',
    poster: '/images/product-shoot/thumbs/thumb-gifting.jpg',
    title: 'Curated Luxury Gifting & Packaging Showcase',
    tag: 'Gifting Reel',
    badge: '02 / Gifting Reel',
  },
  {
    isNative: true,
    id: 'product-reel-model-5',
    videoSrc: '/videos/model 5.mp4',
    poster: '/images/product-shoot/thumbs/thumb-model-5.jpg',
    title: 'Lifestyle Product & Model Campaign Motion',
    tag: 'Campaign Reel',
    badge: '03 / Campaign Reel',
  },
  {
    isNative: true,
    id: 'product-reel-444',
    videoSrc: '/videos/444 (1).mp4',
    poster: '/images/product-shoot/thumbs/thumb-444.jpg',
    title: 'Signature Studio Product Cinema Master',
    tag: 'Studio Cinema',
    badge: '04 / Studio Cinema',
  },
  {
    isNative: true,
    id: 'product-reel-bts',
    videoSrc: '/videos/product-jewellery-behind-the-scenes.mp4',
    poster: '/images/product-shoot/thumbs/thumb-jewellery-bts.jpg',
    title: 'Behind The Scenes — Luxury Jewellery Production Breakdown',
    tag: 'BTS Breakdown',
    badge: '05 / BTS Reel',
    url: 'https://www.instagram.com/reel/DdlycB7Dn08/',
  },
  {
    isNative: true,
    id: 'product-reel-oole',
    videoSrc: '/videos/product-jewellery-oole-commercial.mp4',
    poster: '/images/product-shoot/thumbs/thumb-jewellery-oole.jpg',
    title: 'Oole Style Everyday — Fine Jewellery Commercial Reel',
    tag: 'Jewellery Reel',
    badge: '06 / Jewellery Reel',
    url: 'https://www.instagram.com/reel/DdZHtpjB3kZ/',
  },
  {
    isNative: true,
    id: 'product-reel-chopping-board',
    videoSrc: '/videos/product-chopping-board.mp4',
    poster: '/images/product-shoot/thumbs/thumb-chopping-board.jpg',
    title: 'Precision Craft & Kitchenware — Chopping Board Commercial',
    tag: 'Commercial Reel',
    badge: '07 / Commercial Reel',
    url: 'https://www.instagram.com/reel/DfrvPj9vjAA/?lqvp=bHc2bWVjcnR6Y3Y3',
  },
  {
    id: 'product-reel-heritage-bangle',
    isNative: true,
    videoSrc: '/videos/product-viyana-commercial-reel.mp4',
    poster: '/images/product-shoot/thumbs/thumb-viyana-commercial.jpg',
    title: 'Antique Temple Jewellery — Gold Bangle Commercial',
    tag: 'Heritage Jewellery',
    badge: '08 / Heritage Jewellery',
  },
]

function InfluencerReelItem({ reel }: { reel: InfluencerNativeReel }) {
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasActivated, setHasActivated] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  useVideoInView(videoRef, isPlaying)

  const togglePlay = () => {
    if (!hasActivated) {
      setHasActivated(true)
      setIsPlaying(true)
      return
    }
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {})
    } else {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    if (videoRef.current) {
      videoRef.current.muted = nextMuted
    }
  }

  return (
    <div className="influencer-reel-card influencer-native-reel-card" key={reel.id}>
      <div
        className="influencer-video-crop-wrap influencer-native-crop-wrap"
        onClick={togglePlay}
        role="button"
        tabIndex={0}
      >
        {hasActivated ? (
          <video
            aria-label={reel.title}
            autoPlay
            className="influencer-native-video"
            loop
            muted={isMuted}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
            playsInline
            poster={toMediaUrl(reel.poster)}
            preload="auto"
            ref={videoRef}
            src={toMediaUrl(reel.videoSrc)}
          />
        ) : (
          <img
            alt={reel.title}
            className="influencer-native-video"
            decoding="async"
            loading="eager"
            src={toMediaUrl(reel.poster)}
          />
        )}

        {/* Centered Play Button when Paused */}
        {!isPlaying && (
          <div className="influencer-center-play-overlay">
            <div className="influencer-center-play-circle">
              <Play fill="#ffffff" size={26} />
            </div>
          </div>
        )}

        {/* Native Video Controls */}
        <div className="influencer-video-actions" onClick={(e) => e.stopPropagation()}>
          <button
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="influencer-video-pill"
            onClick={toggleMute}
            type="button"
          >
            {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>
          <button
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="influencer-video-pill"
            onClick={togglePlay}
            type="button"
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function ProductShoot() {
  const [activeProductVideoIndex, setActiveProductVideoIndex] = useState(0)
  const [isProductVideoMuted, setIsProductVideoMuted] = useState(true)
  const [isProductVideoPlaying, setIsProductVideoPlaying] = useState(true)
  const productSectionRef = useRef<HTMLElement>(null)
  const productVideoRef = useRef<HTMLVideoElement>(null)
  const productSliderRef = useRef<HTMLDivElement>(null)
  const isNearProduct = useNearViewport(productSectionRef)
  useVideoInView(productVideoRef, isProductVideoPlaying, isNearProduct)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const scrollProductSlider = (direction: 'prev' | 'next') => {
    if (!productSliderRef.current) return
    const container = productSliderRef.current
    const cards = Array.from(container.querySelectorAll<HTMLElement>('.influencer-reel-card'))
    if (!cards.length) return

    const currentScroll = container.scrollLeft
    const maxScroll = container.scrollWidth - container.clientWidth

    if (direction === 'next') {
      const nextCard = cards.find((c) => c.offsetLeft > currentScroll + 20)
      if (nextCard) {
        container.scrollTo({ left: nextCard.offsetLeft - 16, behavior: 'smooth' })
      } else {
        container.scrollTo({ left: 0, behavior: 'smooth' })
      }
    } else {
      const prevCards = cards.filter((c) => c.offsetLeft < currentScroll - 20)
      if (prevCards.length > 0) {
        const target = prevCards[prevCards.length - 1]
        container.scrollTo({ left: target.offsetLeft - 16, behavior: 'smooth' })
      } else {
        container.scrollTo({ left: maxScroll, behavior: 'smooth' })
      }
    }
  }

  const activeProductVideo = productShootVideos[activeProductVideoIndex]
  const productShootImagesRow2 = [...productShootImages.slice(5), ...productShootImages.slice(0, 5)]

  const handleProductPrev = () => {
    setActiveProductVideoIndex((prev) => (prev === 0 ? productShootVideos.length - 1 : prev - 1))
  }

  const handleProductNext = () => {
    setActiveProductVideoIndex((prev) => (prev === productShootVideos.length - 1 ? 0 : prev + 1))
  }

  const toggleProductPlay = () => {
    if (!productVideoRef.current) return
    if (isProductVideoPlaying) {
      productVideoRef.current.pause()
      setIsProductVideoPlaying(false)
    } else {
      productVideoRef.current.play()
      setIsProductVideoPlaying(true)
    }
  }

  const toggleProductMute = () => {
    if (!productVideoRef.current) return
    productVideoRef.current.muted = !isProductVideoMuted
    setIsProductVideoMuted(!isProductVideoMuted)
  }

  useEffect(() => {
    if (isNearProduct && productVideoRef.current) {
      productVideoRef.current.currentTime = 0
      productVideoRef.current.play().then(() => setIsProductVideoPlaying(true)).catch(() => {})
    }
  }, [activeProductVideoIndex, isNearProduct])

  const handleLightboxPrev = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((prev) => (prev === 0 ? productShootImages.length - 1 : (prev ?? 1) - 1))
  }

  const handleLightboxNext = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((prev) => (prev === productShootImages.length - 1 ? 0 : (prev ?? 0) + 1))
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowLeft') handleLightboxPrev()
      if (e.key === 'ArrowRight') handleLightboxNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxIndex])

  return (
    <section className="product-shoot section-pad" id="product-shoot" ref={productSectionRef}>
      <div className="product-shoot-heading" data-reveal>
        <div>
          <Eyebrow>Product films &amp; photography · Studio master</Eyebrow>
          <h2 className="section-title">Product Shoot <em>Work.</em></h2>
        </div>
        <p className="section-note">
          Tactile macro lighting, cinematic textures, and motion reels.<br />
          From commercial product films to luxury jewellery and high-end Dermera packaging photography.
        </p>
      </div>

      {/* Commercial Product Cinema Video Player with Previous & Next Controls */}
      <div className="product-film-layout" data-reveal>
        <figure className="product-film" style={{ backgroundColor: 'transparent', background: 'transparent' }}>
          <div className="product-cinema-container" style={{ backgroundColor: 'transparent', background: 'transparent', border: 'none', boxShadow: 'none' }}>
            <video
              aria-label={activeProductVideo.title}
              className="product-cinema-video"
              key={activeProductVideo.src}
              loop
              muted={isProductVideoMuted}
              playsInline
              poster={toMediaUrl(activeProductVideo.poster) || '/images/product-shoot/01-melanex-serum.jpg'}
              preload={isNearProduct ? 'metadata' : 'none'}
              ref={productVideoRef}
              src={isNearProduct ? toMediaUrl(activeProductVideo.src) : undefined}
              style={{ backgroundColor: 'transparent', background: 'transparent', objectFit: 'cover' }}
            />

            <div className="product-film-tag">
              <span className="live-dot" />
              <span>{activeProductVideo.tag} · {activeProductVideo.badge}</span>
            </div>

            {/* Quick Floating Previous & Next Buttons */}
            <button
              aria-label="Previous product video"
              className="product-video-arrow product-video-prev"
              onClick={handleProductPrev}
              type="button"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              aria-label="Next product video"
              className="product-video-arrow product-video-next"
              onClick={handleProductNext}
              type="button"
            >
              <ChevronRight size={22} />
            </button>

            {/* In-video quick mute & play controls */}
            <div className="product-video-actions">
              <button
                aria-label={isProductVideoMuted ? 'Unmute video' : 'Mute video'}
                className="product-video-pill"
                onClick={toggleProductMute}
                type="button"
              >
                {isProductVideoMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
                <span>{isProductVideoMuted ? 'Unmute' : 'Mute'}</span>
              </button>
              <button
                aria-label={isProductVideoPlaying ? 'Pause video' : 'Play video'}
                className="product-video-pill"
                onClick={toggleProductPlay}
                type="button"
              >
                {isProductVideoPlaying ? <Pause size={12} /> : <Play size={12} />}
                <span>{isProductVideoPlaying ? 'Pause' : 'Play'}</span>
              </button>
            </div>
          </div>

          {/* Mobile Only: Numbered video selectors 1 2 3 4 5 directly below video player */}
          <div className="product-mobile-numbers-bar" aria-label="Select product video">
            {productShootVideos.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveProductVideoIndex(idx)}
                className={`product-mobile-num-btn ${activeProductVideoIndex === idx ? 'active' : ''}`}
                aria-label={`Video ${idx + 1}`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <figcaption>
            <div>
              <strong>{activeProductVideo.title}</strong>
              <span className="product-film-sub">{activeProductVideo.description}</span>
            </div>
            <div className="product-film-meta-right">
              {activeProductVideo.url && (
                <a
                  className="product-film-insta-btn"
                  href={activeProductVideo.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Instagram size={13} />
                  <span>Instagram</span>
                  <ArrowUpRight size={12} />
                </a>
              )}
              <span>{activeProductVideo.badge}</span>
            </div>
          </figcaption>
        </figure>

        {/* Side Panel: Context & Details */}
        <div className="product-film-side">
          <div className="product-side-card">
            <span className="product-side-mark">PROD / 10</span>
            <h3 className="product-side-title">Motion That Sells Texture &amp; Craft.</h3>
            <p className="product-side-desc">
              Every curve, reflection, and tactile grain captured in crisp studio resolution. Our commercial product films blend cinematic lighting with high-precision macro movement.
            </p>
            <div className="film-active-meta-pill">
              <span className="film-active-index">Film {String(activeProductVideoIndex + 1).padStart(2, '0')} / {String(productShootVideos.length).padStart(2, '0')}</span>
              <span className="film-active-title">{activeProductVideo.title}</span>
            </div>

            <div className="product-film-selector-wrap">
              <span className="selector-label">Cycle Films:</span>
              <div className="product-film-selector-pills">
                {productShootVideos.map((video, idx) => (
                  <button
                    aria-label={`Select ${video.title}`}
                    className={`product-pill-btn ${activeProductVideoIndex === idx ? 'active' : ''}`}
                    key={video.id}
                    onClick={() => setActiveProductVideoIndex(idx)}
                    type="button"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Shoot Vertical Reels Showcase */}
      <div className="product-reels-showcase-section" data-reveal>
        <div className="influencer-shoot-heading">
          <div className="influencer-top-nav-btns">
            <button
              aria-label="Previous product reel"
              className="influencer-nav-arrow-btn"
              onClick={() => scrollProductSlider('prev')}
              type="button"
            >
              <ChevronLeft size={16} />
              <span>Previous</span>
            </button>
            <button
              aria-label="Next product reel"
              className="influencer-nav-arrow-btn"
              onClick={() => scrollProductSlider('next')}
              type="button"
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
          <div>
            <Eyebrow>Commercial &amp; Brand Reels</Eyebrow>
            <h3 className="section-title">Product Shoot <em>Reels.</em></h3>
          </div>
        </div>

        <div className="influencer-slider-wrapper">
          <button
            aria-label="Previous product reel"
            className="influencer-edge-btn influencer-edge-prev"
            onClick={() => scrollProductSlider('prev')}
            type="button"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="influencer-reels-track" ref={productSliderRef}>
            {productReels.map((reel) => (
              <InfluencerReelItem key={reel.id} reel={reel} />
            ))}
          </div>

          <button
            aria-label="Next product reel"
            className="influencer-edge-btn influencer-edge-next"
            onClick={() => scrollProductSlider('next')}
            type="button"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Product Stills: Dual Opposing Horizontal Ribbons */}
      <div className="product-stills-section" data-reveal>
        <div className="product-marquee-showcase">
          {/* Row 1: Flowing Right to Left */}
          <div className="product-marquee-track-wrap">
            <div className="product-marquee-track">
              {[...productShootImages, ...productShootImages].map((product, idx) => {
                const originalIndex = idx % productShootImages.length
                return (
                  <div
                    className="product-marquee-card"
                    key={`row1-${product.image}-${idx}`}
                    onClick={() => setLightboxIndex(originalIndex)}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="product-marquee-img-box">
                      <img alt={product.alt} decoding="async" loading={isNearProduct ? 'eager' : 'lazy'} src={toMediaUrl(product.image)} />
                      <span className="product-marquee-zoom">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Row 2: Flowing Left to Right (Opposite Direction) */}
          <div className="product-marquee-track-wrap product-marquee-track-wrap-second">
            <div className="product-marquee-track product-marquee-track-reverse">
              {[...productShootImagesRow2, ...productShootImagesRow2].map((product, idx) => {
                const originalIndex = productShootImages.findIndex((p) => p.image === product.image)
                return (
                  <div
                    className="product-marquee-card"
                    key={`row2-${product.image}-${idx}`}
                    onClick={() => setLightboxIndex(originalIndex >= 0 ? originalIndex : 0)}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="product-marquee-img-box">
                      <img alt={product.alt} decoding="async" loading={isNearProduct ? 'eager' : 'lazy'} src={toMediaUrl(product.image)} />
                      <span className="product-marquee-zoom">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive High-Speed Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          aria-modal="true"
          className="product-lightbox-overlay"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
        >
          <div
            className="product-lightbox-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Close high-res preview"
              className="lightbox-close-btn"
              onClick={() => setLightboxIndex(null)}
              type="button"
            >
              <X size={20} />
            </button>

            <button
              aria-label="Previous product photo"
              className="lightbox-nav-arrow lightbox-prev"
              onClick={handleLightboxPrev}
              type="button"
            >
              <ChevronLeft size={26} />
            </button>

            <button
              aria-label="Next product photo"
              className="lightbox-nav-arrow lightbox-next"
              onClick={handleLightboxNext}
              type="button"
            >
              <ChevronRight size={26} />
            </button>

            <div className="lightbox-image-container">
              <img
                alt={productShootImages[lightboxIndex].alt}
                className="lightbox-main-img"
                decoding="async"
                loading="eager"
                src={toMediaUrl(productShootImages[lightboxIndex].image)}
              />
            </div>

            <div className="lightbox-info-bar">
              <div className="lightbox-meta">
                <span className="lightbox-count">
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(productShootImages.length).padStart(2, '0')} · {productShootImages[lightboxIndex].type}
                </span>
                <h3>{productShootImages[lightboxIndex].name}</h3>
                <p>{productShootImages[lightboxIndex].description}</p>
              </div>

              {/* Instant jump thumbnails */}
              <div className="lightbox-thumbnails">
                {productShootImages.map((thumb, idx) => (
                  <button
                    aria-label={`Jump to photo ${idx + 1}`}
                    className={`lightbox-thumb ${lightboxIndex === idx ? 'active' : ''}`}
                    key={thumb.image}
                    onClick={() => setLightboxIndex(idx)}
                    type="button"
                  >
                    <img alt="" src={thumb.image} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

/* ========================================================
   Podcast Shoot Section - Embedded Videos (2 Lines)
   ======================================================== */
const podcastYoutubeVideos = [
  {
    id: 'TxPzxJCl37o',
    src: 'https://www.youtube.com/embed/TxPzxJCl37o?si=8h2XT5mSPGRIxd7-',
  },
  {
    id: 'ot6-O-UoyVk',
    src: 'https://www.youtube.com/embed/ot6-O-UoyVk?si=lRp90muWFq_x-zay',
  },
]

const podcastInstagramReels = [
  {
    id: 'De6xjqugCR8',
    url: 'https://www.instagram.com/reel/De6xjqugCR8/?exln=MTVvNWV4dzJ3dnhodg==',
  },
  {
    id: 'De1xXjtjK8R',
    url: 'https://www.instagram.com/reel/De1xXjtjK8R/?exln=MW9xOTMzcXVidHZjdg==',
  },
]

function PodcastShoot({ onSelectService: _onSelectService }: { onSelectService?: (service: string) => void }) {
  const youtubeSliderRef = useRef<HTMLDivElement>(null)
  const instaSliderRef = useRef<HTMLDivElement>(null)

  const scrollLine = (ref: React.RefObject<HTMLDivElement | null>, direction: 'prev' | 'next') => {
    if (!ref.current) return
    const container = ref.current
    const cards = Array.from(container.children) as HTMLElement[]
    if (!cards.length) return

    const currentScroll = container.scrollLeft
    const maxScroll = container.scrollWidth - container.clientWidth

    if (direction === 'next') {
      const nextCard = cards.find((c) => c.offsetLeft > currentScroll + 20)
      if (nextCard) {
        container.scrollTo({ left: nextCard.offsetLeft, behavior: 'smooth' })
      } else {
        container.scrollTo({ left: 0, behavior: 'smooth' })
      }
    } else {
      const prevCards = cards.filter((c) => c.offsetLeft < currentScroll - 20)
      if (prevCards.length > 0) {
        const target = prevCards[prevCards.length - 1]
        container.scrollTo({ left: target.offsetLeft, behavior: 'smooth' })
      } else {
        container.scrollTo({ left: maxScroll, behavior: 'smooth' })
      }
    }
  }

  const handlePrev = () => {
    scrollLine(youtubeSliderRef, 'prev')
    scrollLine(instaSliderRef, 'prev')
  }

  const handleNext = () => {
    scrollLine(youtubeSliderRef, 'next')
    scrollLine(instaSliderRef, 'next')
  }

  return (
    <section className="podcast-shoot section-pad" id="podcast-shoot">
      <div className="podcast-shoot-heading" data-reveal>
        <div>
          <Eyebrow>Podcast Shoot</Eyebrow>
          <h2 className="section-title">Podcast <em>Shoot.</em></h2>
        </div>

        {/* Previous & Next Navigation Buttons */}
        <div className="podcast-top-nav-btns">
          <button
            aria-label="Previous podcast video"
            className="podcast-nav-arrow-btn"
            onClick={handlePrev}
            type="button"
          >
            <ChevronLeft size={16} />
            <span>Previous</span>
          </button>
          <button
            aria-label="Next podcast video"
            className="podcast-nav-arrow-btn"
            onClick={handleNext}
            type="button"
          >
            <span>Next</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="podcast-content-layout" data-reveal>
        {/* Line 1: YouTube Videos in 1 Line */}
        <div className="podcast-line-wrap">
          <button
            aria-label="Previous YouTube video"
            className="podcast-edge-btn podcast-edge-prev"
            onClick={() => scrollLine(youtubeSliderRef, 'prev')}
            type="button"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            aria-label="Next YouTube video"
            className="podcast-edge-btn podcast-edge-next"
            onClick={() => scrollLine(youtubeSliderRef, 'next')}
            type="button"
          >
            <ChevronRight size={22} />
          </button>

          <div className="podcast-youtube-line" ref={youtubeSliderRef}>
            {podcastYoutubeVideos.map((video) => (
              <div className="podcast-youtube-card" key={video.id}>
                <div className="podcast-youtube-wrap">
                  <iframe
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="podcast-youtube-iframe"
                    frameBorder="0"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    src={video.src}
                    title="YouTube video player"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Line 2: Instagram Videos in 1 Line */}
        <div className="podcast-line-wrap">
          <button
            aria-label="Previous Instagram reel"
            className="podcast-edge-btn podcast-edge-prev"
            onClick={() => scrollLine(instaSliderRef, 'prev')}
            type="button"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            aria-label="Next Instagram reel"
            className="podcast-edge-btn podcast-edge-next"
            onClick={() => scrollLine(instaSliderRef, 'next')}
            type="button"
          >
            <ChevronRight size={22} />
          </button>

          <div className="podcast-insta-line" ref={instaSliderRef}>
            {podcastInstagramReels.map((reel) => (
              <div className="podcast-insta-card" key={reel.id}>
                <div className="podcast-insta-crop-wrap">
                  <iframe
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    className="podcast-insta-iframe"
                    frameBorder="0"
                    loading="eager"
                    scrolling="no"
                    src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                    title={`Instagram Reel ${reel.id}`}
                  />
                </div>
                {/* Fallback direct link button */}
                <a
                  className="podcast-visit-insta-link"
                  href={reel.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Instagram size={14} />
                  <span>Watch on Instagram</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ========================================================
   Advertisement Campaigns Section
   ======================================================== */
const advertisementFilms = [
  {
    id: 'ad-rohith-worexa',
    title: 'Worexa Technologies — Brand Advertisement Film',
    tag: 'Brand Ad',
    category: 'Corporate & Digital Ad',
    badge: '01 / Worexa Commercial',
    src: '/videos/ROHITH AD-compressed.mp4',
    poster: '/images/advertisement/thumb-rohith-ad.jpg',
    description:
      'Strategic executive storytelling and high-retention commercial framing crafted for Worexa Technologies across digital and social platforms.',
  },
]

function AdvertisementShoot({ onSelectService }: { onSelectService?: (service: string) => void }) {
  const [activeAdIndex, setActiveAdIndex] = useState(0)
  const [isAdPlaying, setIsAdPlaying] = useState(true)
  const [isAdMuted, setIsAdMuted] = useState(true)
  const adSectionRef = useRef<HTMLElement>(null)
  const adVideoRef = useRef<HTMLVideoElement>(null)
  const isNearAd = useNearViewport(adSectionRef)
  useVideoInView(adVideoRef, isAdPlaying, isNearAd)

  const activeAd = advertisementFilms[activeAdIndex]

  useEffect(() => {
    if (isNearAd && adVideoRef.current) {
      adVideoRef.current.currentTime = 0
      adVideoRef.current.play().then(() => setIsAdPlaying(true)).catch(() => {})
    }
  }, [activeAdIndex, isNearAd])

  const handlePrevAd = () => {
    setActiveAdIndex((prev) => (prev === 0 ? advertisementFilms.length - 1 : prev - 1))
  }

  const handleNextAd = () => {
    setActiveAdIndex((prev) => (prev === advertisementFilms.length - 1 ? 0 : prev + 1))
  }

  const toggleAdPlay = () => {
    if (!adVideoRef.current) return
    if (adVideoRef.current.paused) {
      adVideoRef.current.play().then(() => setIsAdPlaying(true)).catch(() => {})
    } else {
      adVideoRef.current.pause()
      setIsAdPlaying(false)
    }
  }

  const toggleAdMute = () => {
    if (!adVideoRef.current) return
    adVideoRef.current.muted = !isAdMuted
    setIsAdMuted(!isAdMuted)
  }

  return (
    <section className="advertisement-shoot section-pad" id="advertisement-shoot" ref={adSectionRef}>
      <div className="advertisement-shoot-heading" data-reveal>
        <div>
          <Eyebrow>Commercial Ads &amp; Brand Campaigns · Broadcast &amp; Digital</Eyebrow>
          <h2 className="section-title">
            Advertisement <em>Campaigns.</em>
          </h2>
        </div>
        <p className="section-note">
          High-impact commercial films engineered to command attention, communicate brand authority, and drive measurable audience conversion.
        </p>
      </div>

      <div className="advertisement-layout" data-reveal>
        {/* Left: Sleek Portrait Advertisement Video Frame */}
        <figure className="advertisement-video-card">
          <div className="advertisement-video-frame">
            <video
              aria-label={activeAd.title}
              className="advertisement-video-el"
              key={activeAd.src}
              loop
              muted={isAdMuted}
              playsInline
              poster={toMediaUrl(activeAd.poster)}
              preload={isNearAd ? 'metadata' : 'none'}
              ref={adVideoRef}
              src={isNearAd ? toMediaUrl(activeAd.src) : undefined}
            />

            <div className="advertisement-video-tag">
              <span className="live-dot" />
              <span>{activeAd.badge}</span>
            </div>

            {advertisementFilms.length > 1 && (
              <>
                <button
                  aria-label="Previous advertisement"
                  className="advertisement-video-arrow advertisement-video-prev"
                  onClick={handlePrevAd}
                  type="button"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  aria-label="Next advertisement"
                  className="advertisement-video-arrow advertisement-video-next"
                  onClick={handleNextAd}
                  type="button"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            <div className="advertisement-video-actions">
              <button
                aria-label={isAdMuted ? 'Unmute advertisement' : 'Mute advertisement'}
                className="advertisement-video-pill"
                onClick={toggleAdMute}
                type="button"
              >
                {isAdMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
                <span>{isAdMuted ? 'Unmute' : 'Mute'}</span>
              </button>
              <button
                aria-label={isAdPlaying ? 'Pause advertisement' : 'Play advertisement'}
                className="advertisement-video-pill"
                onClick={toggleAdPlay}
                type="button"
              >
                {isAdPlaying ? <Pause size={12} /> : <Play size={12} />}
                <span>{isAdPlaying ? 'Pause' : 'Play'}</span>
              </button>
            </div>
          </div>
        </figure>

        {/* Right: Editorial Details & Interactive Campaign Selector */}
        <div className="advertisement-side-card">
          <div className="advertisement-side-top">
            <span className="advertisement-side-mark">AD / CAMPAIGNS</span>
            <h3 className="advertisement-side-title">
              Storytelling Built For Brand Recall &amp; Conversion.
            </h3>
            <p className="advertisement-side-desc">
              {activeAd.description}
            </p>

            <div className="advertisement-specs-row">
              <span><Tv size={14} /> Digital &amp; Broadcast TVC</span>
              <span><Target size={14} /> High-Retention Hooks</span>
              <span><Clapperboard size={14} /> 4K Commercial Finishing</span>
            </div>
          </div>

          <div className="advertisement-playlist-wrap">
            <span className="advertisement-playlist-label">Advertisement Films Catalog:</span>
            <div className="advertisement-playlist-list">
              {advertisementFilms.map((film, idx) => (
                <button
                  aria-label={`Play ${film.title}`}
                  className={`advertisement-playlist-item ${activeAdIndex === idx ? 'active' : ''}`}
                  key={film.id}
                  onClick={() => setActiveAdIndex(idx)}
                  type="button"
                >
                  <div className="advertisement-playlist-left">
                    <span className="advertisement-playlist-num">0{idx + 1}</span>
                    <div className="advertisement-playlist-meta">
                      <strong>{film.title}</strong>
                      <span>{film.tag} · {film.category}</span>
                    </div>
                  </div>
                  <span className="advertisement-playlist-icon">
                    {activeAdIndex === idx ? <Play size={12} /> : <ChevronRight size={14} />}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="advertisement-cta-row">
            <a
              className="advertisement-cta-btn"
              href="https://viyana.productions/contact"
              onClick={(e) => {
                if (onSelectService) {
                  e.preventDefault()
                  onSelectService('Advertisement')
                }
              }}
            >
              <span>Book an Ad Campaign</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              className="advertisement-secondary-link"
              href="/work/advertisement"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>Full Case Study</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ========================================================
   Commercial Ads Section (3 Real Commercial Videos)
   ======================================================== */
const commercialAdsFilms: InfluencerNativeReel[] = [
  {
    id: 'commercial-gopalan-main',
    isNative: true,
    videoSrc: '/videos/MAIN VIDEO (1).mp4',
    poster: '/images/commercial-ads/thumb-main-video.jpg',
    title: 'Gopalan Workspace — The Next Stop Commercial Film',
    tag: 'Commercial Ad',
    badge: '01 / 4K Commercial',
  },
  {
    id: 'commercial-gopalan-17',
    isNative: true,
    videoSrc: '/videos/17.mp4',
    poster: '/images/commercial-ads/thumb-17.jpg',
    title: 'Gopalan Workspace — Reception & Brand Film',
    tag: 'Commercial Reel',
    badge: '02 / Brand Reel',
  },
  {
    id: 'commercial-gopalan-18',
    isNative: true,
    videoSrc: '/videos/18.mp4',
    poster: '/images/commercial-ads/thumb-18.jpg',
    title: 'Gopalan Workspace — Interior Walkthrough Commercial',
    tag: 'Commercial Reel',
    badge: '03 / Space Showcase',
  },
]

function CommercialAdCard({ film, isFeatured = false }: { film: InfluencerNativeReel; isFeatured?: boolean }) {
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasActivated, setHasActivated] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  useVideoInView(videoRef, isPlaying)

  const togglePlay = () => {
    if (!hasActivated) {
      setHasActivated(true)
      setIsPlaying(true)
      return
    }
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {})
      setIsPlaying(true)
    } else {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    if (videoRef.current) {
      videoRef.current.muted = nextMuted
    }
  }

  return (
    <div className={`commercial-ad-card ${isFeatured ? 'commercial-ad-card--wide' : 'commercial-ad-card--portrait'}`}>
      <div
        className="commercial-ad-frame"
        onClick={togglePlay}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            togglePlay()
          }
        }}
      >
        {hasActivated ? (
          <video
            aria-label={film.title}
            autoPlay
            className="commercial-ad-media"
            loop
            muted={isMuted}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
            playsInline
            poster={toMediaUrl(film.poster)}
            preload="auto"
            ref={videoRef}
            src={toMediaUrl(film.videoSrc)}
          />
        ) : (
          <img
            alt={film.title}
            className="commercial-ad-media"
            decoding="async"
            loading="eager"
            src={toMediaUrl(film.poster)}
          />
        )}

        {!isPlaying && (
          <div className="influencer-center-play-overlay">
            <div className="influencer-center-play-circle">
              <Play fill="#ffffff" size={26} />
            </div>
          </div>
        )}

        <div className="influencer-video-actions" onClick={(e) => e.stopPropagation()}>
          <button
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="influencer-video-pill"
            onClick={toggleMute}
            type="button"
          >
            {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>
          <button
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="influencer-video-pill"
            onClick={togglePlay}
            type="button"
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function CommercialAdsShoot() {
  return (
    <section className="commercial-ads-shoot section-pad" id="commercial-ads">
      <div className="commercial-ads-heading" data-reveal>
        <div>
          <Eyebrow>Commercial Film Production · Broadcast &amp; Digital</Eyebrow>
          <h2 className="section-title">
            Commercial <em>Ads.</em>
          </h2>
        </div>
        <p className="section-note">
          Cinematic commercial productions and spatial brand films crafted to command attention across television, digital, and social campaigns.
        </p>
      </div>

      <div className="commercial-ads-bento" data-reveal>
        {commercialAdsFilms.map((film, idx) => (
          <CommercialAdCard key={film.id} film={film} isFeatured={idx === 0} />
        ))}
      </div>
    </section>
  )
}

const graphicDesignImages = [
  { image: '/images/product-shoot/10-antique-gold-bangles-sculptural.jpg', alt: 'Antique gold bangles product shoot visual' },
  { image: '/images/product-shoot/01-melanex-serum.jpg', alt: 'Melanex skincare serum product shoot visual' },
  { image: '/images/product-shoot/07-antique-gold-necklace-chess.jpg', alt: 'Heritage gold necklace product shoot visual' },
  { image: '/images/product-shoot/06-luxury-skincare-composition.jpg', alt: 'Luxury skincare bottle composition visual' },
  { image: '/images/product-shoot/11-pearl-butterfly-gold-chain-nest.jpg', alt: 'Pearl butterfly fine gold chain product still' },
  { image: '/images/model-shoot/01-emerald-saree-model.jpg', alt: 'Emerald saree model portfolio portrait' },
  { image: '/images/model-shoot/DSC06200 .jpg', alt: 'Midnight gold-bordered saree model portfolio portrait' },
  { image: '/images/model-shoot/IMG_0656 .jpg', alt: 'Crimson heritage jewellery model portfolio portrait' },
  { image: '/images/model-shoot/DSC017321.jpg', alt: 'Editorial studio model portfolio frame' },
  { image: '/images/model-shoot/IMG_0833.jpg', alt: 'Lavender silk drape model portfolio portrait' },
]

function GraphicDesignShoot() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const handlePrevImg = () => {
    if (lightboxIdx === null) return
    setLightboxIdx((prev) => (prev === 0 ? graphicDesignImages.length - 1 : (prev ?? 1) - 1))
  }

  const handleNextImg = () => {
    if (lightboxIdx === null) return
    setLightboxIdx((prev) => (prev === graphicDesignImages.length - 1 ? 0 : (prev ?? 0) + 1))
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowLeft') handlePrevImg()
      if (e.key === 'ArrowRight') handleNextImg()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIdx])

  return (
    <section className="graphic-design-shoot section-pad" id="graphic-design">
      <div className="graphic-design-heading" data-reveal>
        <div>
          <Eyebrow>Graphic Design &amp; Visual Identity · Product &amp; Model Stills</Eyebrow>
          <h2 className="section-title">Graphic <em>Design.</em></h2>
        </div>
      </div>

      {/* Images-only 5 + 5 Grid (5 Product Shoot + 5 Model Portfolio) */}
      <div className="graphic-design-grid" data-reveal>
        {graphicDesignImages.map((item, idx) => (
          <button
            key={item.image}
            type="button"
            className="graphic-design-card"
            onClick={() => setLightboxIdx(idx)}
            aria-label={item.alt}
          >
            <img alt={item.alt} decoding="async" loading="lazy" src={toMediaUrl(item.image)} />
          </button>
        ))}
      </div>

      {lightboxIdx !== null && (
        <div className="lightbox-overlay" onClick={() => setLightboxIdx(null)} role="dialog" aria-modal="true">
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              aria-label="Close lightbox"
              className="lightbox-close-btn"
              onClick={() => setLightboxIdx(null)}
              type="button"
            >
              <X size={22} />
            </button>
            <button aria-label="Previous image" className="lightbox-nav-btn prev" onClick={handlePrevImg} type="button">
              <ChevronLeft size={26} />
            </button>
            <img
              alt={graphicDesignImages[lightboxIdx].alt}
              className="lightbox-main-img"
              src={toMediaUrl(graphicDesignImages[lightboxIdx].image)}
            />
            <button aria-label="Next image" className="lightbox-nav-btn next" onClick={handleNextImg} type="button">
              <ChevronRight size={26} />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

function About() {
  const [rotationOffset, setRotationOffset] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [aboutLightboxIndex, setAboutLightboxIndex] = useState<number | null>(null)
  const [isShowreelOpen, setIsShowreelOpen] = useState(false)
  const showreelVideoRef = useRef<HTMLVideoElement>(null)
  const [isReelMuted, setIsReelMuted] = useState(false)

  // 9 real portfolio works from Viyana Productions
  const chakraWorksPool = [
    {
      id: 'emerald-saree',
      type: 'image',
      title: 'Emerald Silk & Temple Gold Jewellery',
      subtitle: 'Model Shoot · Heritage Campaign',
      image: '/images/model-shoot/01-emerald-saree-model.jpg',
      alt: 'Model portrait in emerald silk saree and antique gold jewellery by Viyana Productions',
      badge: '01 / Heritage Master',
    },
    {
      id: 'black-sequin',
      type: 'image',
      title: 'Midnight Sequin & Diamond Editorial',
      subtitle: 'Model Shoot · Contemporary Saree',
      image: '/images/model-shoot/02-black-sequin-saree.jpg',
      alt: 'Editorial model in black sequin saree by Viyana Productions',
      badge: '02 / Studio Editorial',
    },
    {
      id: 'temple-silhouette',
      type: 'image',
      title: 'Architectural Shadow & Handloom Drape',
      subtitle: 'Model Shoot · Classical Silhouette',
      image: '/images/model-shoot/03-temple-heritage-pose.jpg',
      alt: 'Model in classical temple architecture pose by Viyana Productions',
      badge: '03 / Cultural Grace',
    },
    {
      id: 'luminex-botanical',
      type: 'image',
      title: 'Luminex Luminous Face Wash & Botanical Leaves',
      subtitle: 'Product Shoot · Foam & Dewdrop Study',
      image: '/images/product-shoot/luminex-facewash-botanical-dew.jpg',
      alt: 'Luminex Face Wash on foam with fresh green leaves and water drops',
      badge: '04 / Botanical Cosmetics',
    },
    {
      id: 'luminex-foam-hand',
      type: 'image',
      title: 'Luminex Luminous Face Wash In-Hand',
      subtitle: 'Product Shoot · Foaming Lather Study',
      image: '/images/product-shoot/luminex-facewash-foam-hand.jpg',
      alt: 'Luminex face wash tube held in hand with rich lather',
      badge: '05 / Sensorial Skincare',
    },
    {
      id: 'dewexa-podium',
      type: 'image',
      title: 'Dewexa Dermal Bio Cloud Cream Podium',
      subtitle: 'Product Shoot · Luxury Packaging & Texture',
      image: '/images/product-shoot/dewexa-biocloud-cream-podium.jpg',
      alt: 'Dewexa Cloud Cream jar and crimson packaging box on pedestal',
      badge: '06 / Tactile Packaging',
    },
    {
      id: 'primex-silhouette',
      type: 'image',
      title: 'Primex Dermal Repair Toner Cum Face Serum',
      subtitle: 'Product Shoot · Shadow Silhouette Installation',
      image: '/images/product-shoot/primex-toner-serum-silhouette.jpg',
      alt: 'Primex Dermal Repair Toner Serum floating with silhouette hands behind scrim',
      badge: '07 / Conceptual Optics',
    },
    {
      id: 'dewexa-bubbles',
      type: 'image',
      title: 'Dewexa Bio Cloud Cream Floating in Bubbles',
      subtitle: 'Product Shoot · Zero-Gravity Levitation',
      image: '/images/product-shoot/dewexa-biocloud-cream-bubbles.jpg',
      alt: 'Dewexa Bio Cloud Cream floating with crystalline bubbles',
      badge: '08 / Levitation Study',
    },
    {
      id: 'genex-ribbons',
      type: 'image',
      title: 'Genex Advanced PDRN+ Revitalizing Serum',
      subtitle: 'Product Shoot · Swirling Pink Liquid Ribbons',
      image: '/images/product-shoot/genex-pdrn-serum-ribbons.jpg',
      alt: 'Genex Advanced PDRN+ Revitalizing face serum bottle with pink liquid ribbons',
      badge: '09 / Liquid Motion',
    },
    {
      id: 'clinical-formulation',
      type: 'image',
      title: 'Clinical Formulation & Dropper Study',
      subtitle: 'Product Shoot · Laboratory Strobe Precision',
      image: '/images/product-shoot/06-luxury-skincare-composition.jpg',
      alt: 'Clinical skincare dropper and bottle composition',
      badge: '10 / Clinical Skincare',
    },
    {
      id: 'cellular-repair',
      type: 'image',
      title: 'Cellular Repair Essence Pedestal',
      subtitle: 'Product Shoot · Monochromatic Still Life',
      image: '/images/product-shoot/07-dermal-repair-studio.jpg',
      alt: 'Dermera Cellular Repair Essence bottle on studio pedestal',
      badge: '11 / Minimalist Luxury',
    },
    {
      id: 'facewash-splash',
      type: 'image',
      title: 'Luminex Face Wash Active Splash',
      subtitle: 'Product Shoot · High-Speed Droplet Motion',
      image: '/images/product-shoot/luminex-facewash-splash-active.jpg',
      alt: 'Luminex face wash tube with dynamic water splash',
      badge: '12 / High-Speed Motion',
    },
  ]

  // Auto-change images in the chakra slices every 3.5 seconds
  useEffect(() => {
    if (isHovered) return
    const interval = setInterval(() => {
      setRotationOffset((prev) => (prev + 1) % chakraWorksPool.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [isHovered, chakraWorksPool.length])

  // 8 Slices covering full 360-degree circle with exact symmetric geometry
  const fullChakraSlices = [
    { id: 1, path: 'M 619.9 326.5 A 300 300 0 0 1 536.7 527.5 L 410.3 406.4 A 125 125 0 0 0 445.0 322.7 Z', imgX: 402, imgY: 314, imgW: 226, imgH: 221 },
    { id: 2, path: 'M 527.5 536.7 A 300 300 0 0 1 326.5 619.9 L 322.7 445.0 A 125 125 0 0 0 406.4 410.3 Z', imgX: 314, imgY: 402, imgW: 221, imgH: 226 },
    { id: 3, path: 'M 313.5 619.9 A 300 300 0 0 1 112.5 536.7 L 233.6 410.3 A 125 125 0 0 0 317.3 445.0 Z', imgX: 104, imgY: 402, imgW: 221, imgH: 226 },
    { id: 4, path: 'M 103.3 527.5 A 300 300 0 0 1 20.1 326.5 L 195.0 322.7 A 125 125 0 0 0 229.7 406.4 Z', imgX: 12, imgY: 314, imgW: 226, imgH: 221 },
    { id: 5, path: 'M 20.1 313.5 A 300 300 0 0 1 103.3 112.5 L 229.7 233.6 A 125 125 0 0 0 195.0 317.3 Z', imgX: 12, imgY: 104, imgW: 226, imgH: 221 },
    { id: 6, path: 'M 112.5 103.3 A 300 300 0 0 1 313.5 20.1 L 317.3 195.0 A 125 125 0 0 0 233.6 229.7 Z', imgX: 104, imgY: 12, imgW: 221, imgH: 226 },
    { id: 7, path: 'M 326.5 20.1 A 300 300 0 0 1 527.5 103.3 L 406.4 229.7 A 125 125 0 0 0 322.7 195.0 Z', imgX: 314, imgY: 12, imgW: 221, imgH: 226 },
    { id: 8, path: 'M 536.7 112.5 A 300 300 0 0 1 619.9 313.5 L 445.0 317.3 A 125 125 0 0 0 410.3 233.6 Z', imgX: 402, imgY: 104, imgW: 226, imgH: 221 },
  ]

  const handleSliceClick = (sliceIdx: number) => {
    const itemIndex = (rotationOffset + sliceIdx) % chakraWorksPool.length
    setAboutLightboxIndex(itemIndex)
  }

  return (
    <section className="about-section section-pad" id="about">
      <div className="about-heading" data-reveal>
        <div>
          <Eyebrow>Bangalore Creative Studio · Photography &amp; Cinema</Eyebrow>
          <h2 className="section-title">About <em>Us.</em></h2>
        </div>
      </div>

      <div className="about-studio-layout" data-reveal>
        {/* Left Side: FULL 360° ROTATING CHAKRA WHEEL with STATIONARY CENTER LOGO */}
        <div className="about-wheel-side">
          <div
            className="about-full-chakra-wrapper"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <svg
              aria-label="Viyana Productions full circular rotating chakra showcase wheel"
              className="about-full-chakra-svg"
              role="img"
              viewBox="0 0 640 640"
            >
              <defs>
                {fullChakraSlices.map((slice) => (
                  <clipPath id={`full-chakra-clip-${slice.id}`} key={slice.id}>
                    <path d={slice.path} />
                  </clipPath>
                ))}
                <filter id="chakra-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#caa867" floodOpacity="0.22" />
                </filter>
              </defs>

              {/* 1. OUTER ROTATING RING OF 8 SLICES */}
              <g className={`full-chakra-outer-ring ${isHovered ? 'paused' : ''}`}>
                {fullChakraSlices.map((slice, idx) => {
                  const item = chakraWorksPool[(rotationOffset + idx) % chakraWorksPool.length]
                  return (
                    <g
                      className="chakra-slice-group"
                      key={slice.id}
                      onClick={() => handleSliceClick(idx)}
                      role="button"
                      tabIndex={0}
                    >
                      {/* Outline and Background */}
                      <path
                        className="chakra-slice-border"
                        d={slice.path}
                        fill="#f7f3ec"
                        stroke="#ffffff"
                        strokeWidth="3.5"
                      />
                      {/* Auto-Changing Real Work Image */}
                      <image
                        className="chakra-slice-img-fade"
                        clipPath={`url(#full-chakra-clip-${slice.id})`}
                        height={slice.imgH}
                        href={item.image}
                        xlinkHref={item.image}
                        key={`${slice.id}-${item.image}`}
                        preserveAspectRatio="xMidYMid slice"
                        width={slice.imgW}
                        x={slice.imgX}
                        y={slice.imgY}
                      />
                      {/* Hover Tint */}
                      <path
                        className="chakra-slice-hover-tint"
                        clipPath={`url(#full-chakra-clip-${slice.id})`}
                        d={slice.path}
                      />
                    </g>
                  )
                })}
              </g>

              {/* 2. STATIONARY CENTER HUB: Perfectly Level, Upright & Clean Logo */}
              <g className="full-chakra-center-hub">
                {/* Outer decorative ring */}
                <circle cx="320" cy="320" r="128" fill="#fdfbf7" stroke="#e8e2d7" strokeWidth="2" />
                {/* Inner crisp white circle */}
                <circle cx="320" cy="320" r="118" fill="#ffffff" stroke="#caa867" strokeWidth="2" />

                {/* Viyana Official Logo Clean & Centered */}
                <image
                  className="full-chakra-hub-logo"
                  height="54"
                  href="/images/viyana-logo-dark.png"
                  xlinkHref="/images/viyana-logo-dark.png"
                  preserveAspectRatio="xMidYMid meet"
                  width="120"
                  x="260"
                  y="240"
                />

                <text className="full-chakra-hub-title" textAnchor="middle" x="320" y="315">
                  YOUR STORY. OUR LENS
                </text>
                <text className="full-chakra-hub-sub" textAnchor="middle" x="320" y="335">
                  FROM PORTRAITS TO CAMPAIGNS
                </text>
                <text className="full-chakra-hub-sub" textAnchor="middle" x="320" y="353">
                  CAPTURED WITH HEART
                </text>
                <text className="full-chakra-hub-hint" textAnchor="middle" x="320" y="380">
                  TAP SLICE FOR 4K DETAIL ↗
                </text>
                <text className="full-chakra-hub-status" textAnchor="middle" x="320" y="402">
                  {isHovered ? '❚❚ ROTATION PAUSED' : '● ROTATING CHAKRA'}
                </text>
              </g>
            </svg>

            {/* Quick 4K Studio Showreel Floating Button */}
            <button
              aria-label="Play 4K Studio Showreel"
              className="about-wheel-showreel-pill"
              onClick={() => setIsShowreelOpen(true)}
              type="button"
            >
              <Play size={13} />
              <span>Watch 4K Showreel</span>
            </button>
          </div>
        </div>

        {/* Right Side: Editorial Manifesto, Studio Pillars & Book Session CTA */}
        <div className="about-editorial-side">
          <div className="about-brand-tag">
            <span>VIYANA PHOTOGRAPHY &amp; CINEMA</span>
          </div>

          <h3 className="about-manifesto-title">
            We Create Visuals That Make <em>Stories Matter.</em>
          </h3>

          <p className="about-lede">
            Viyana is an independent creative film, photography, and commercial production studio in Bangalore dedicated to bringing brands, stories, and human emotion to life through deliberate cinema craftsmanship.
          </p>

          <p className="about-desc">
            We believe every brand, model narrative, and product carries a story worth telling. Our approach combines deliberate art direction, master cinema optics, and human intimacy to craft visuals that don&apos;t just capture attention — they leave an indelible impression.
          </p>

          <p className="about-desc">
            From intimate model and portrait campaigns to high-precision product commercials and brand lookbooks, we engineer work that connects deeply, drives desire, and endures.
          </p>

          {/* 3 Studio Excellence Pillars */}
          <div className="about-pillars-grid">
            <div className="about-pillar-card">
              <span className="about-pillar-num">01</span>
              <h4>Cinematic Storytelling</h4>
              <p>Real emotion, unstaged beauty, and directional light crafted to elevate brand desire.</p>
            </div>
            <div className="about-pillar-card">
              <span className="about-pillar-num">02</span>
              <h4>Studio &amp; Location Optics</h4>
              <p>4K master cinema primes, tactile lighting rigs, and film-calibrated colors.</p>
            </div>
            <div className="about-pillar-card">
              <span className="about-pillar-num">03</span>
              <h4>Omnichannel Masters</h4>
              <p>16:9 Commercial cinema, 9:16 viral vertical reels, and editorial stills.</p>
            </div>
          </div>

          {/* Action Row */}
          <div className="about-actions-row">
            <a className="about-book-btn" href="https://viyana.productions/contact">
              <span>BOOK YOUR SESSION TODAY</span>
              <ArrowUpRight size={16} />
            </a>
            <button
              className="about-showreel-trigger-btn"
              onClick={() => setIsShowreelOpen(true)}
              type="button"
            >
              <Play size={14} />
              <span>Play 4K Showreel</span>
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox for Inspecting Real Chakra Work in High Resolution */}
      {aboutLightboxIndex !== null && (
        <div className="product-lightbox-overlay" onClick={() => setAboutLightboxIndex(null)}>
          <div className="product-lightbox-modal" onClick={(e) => e.stopPropagation()}>
            <button
              aria-label="Close lightbox"
              className="lightbox-close-btn"
              onClick={() => setAboutLightboxIndex(null)}
              type="button"
            >
              <X size={20} />
            </button>

            <button
              aria-label="Previous work"
              className="lightbox-nav-arrow lightbox-prev"
              onClick={() => setAboutLightboxIndex((prev) => (prev === 0 ? chakraWorksPool.length - 1 : (prev ?? 1) - 1))}
              type="button"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="lightbox-image-container">
              <img
                alt={chakraWorksPool[aboutLightboxIndex].alt}
                className="lightbox-main-img"
                decoding="async"
                loading="lazy"
                src={chakraWorksPool[aboutLightboxIndex].image}
              />
            </div>

            <button
              aria-label="Next work"
              className="lightbox-nav-arrow lightbox-next"
              onClick={() => setAboutLightboxIndex((prev) => (prev === chakraWorksPool.length - 1 ? 0 : (prev ?? 0) + 1))}
              type="button"
            >
              <ChevronRight size={22} />
            </button>

            <div className="lightbox-info-bar">
              <div className="lightbox-details">
                <span className="lightbox-count">
                  0{aboutLightboxIndex + 1} / 0{chakraWorksPool.length} · {chakraWorksPool[aboutLightboxIndex].badge}
                </span>
                <h3>{chakraWorksPool[aboutLightboxIndex].title}</h3>
                <p>{chakraWorksPool[aboutLightboxIndex].subtitle}</p>
              </div>

              <div className="lightbox-thumbnails">
                {chakraWorksPool.map((item, idx) => (
                  <button
                    aria-label={`View work ${idx + 1}`}
                    className={`lightbox-thumb-btn ${aboutLightboxIndex === idx ? 'active' : ''}`}
                    key={item.id}
                    onClick={() => setAboutLightboxIndex(idx)}
                    type="button"
                  >
                    <img alt="" src={item.image} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4K Studio Showreel Video Modal */}
      {isShowreelOpen && (
        <div className="product-lightbox-overlay" onClick={() => setIsShowreelOpen(false)}>
          <div className="about-showreel-modal" onClick={(e) => e.stopPropagation()}>
            <button
              aria-label="Close showreel"
              className="lightbox-close-btn"
              onClick={() => setIsShowreelOpen(false)}
              type="button"
            >
              <X size={22} />
            </button>

            <div className="about-showreel-video-wrap">
              <video
                aria-label="Viyana Productions 4K Studio Showreel"
                autoPlay
                className="about-modal-video"
                controls
                loop
                muted={isReelMuted}
                playsInline
                poster="/images/video-thumbs/thumb-showreel-hero.jpg"
                preload="auto"
                ref={showreelVideoRef}
                src="/showreel-1080p-fast.mp4"
              />
            </div>

            <div className="about-showreel-meta">
              <div>
                <span className="showreel-meta-tag">Flagship Cinema Master · 4K</span>
                <h4>Viyana Productions — Studio Showreel</h4>
              </div>
              <button
                className="showreel-audio-toggle"
                onClick={() => {
                  if (showreelVideoRef.current) {
                    showreelVideoRef.current.muted = !isReelMuted
                    setIsReelMuted(!isReelMuted)
                  }
                }}
                type="button"
              >
                {isReelMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                <span>{isReelMuted ? 'Unmute' : 'Mute'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}


type ServiceItem = {
  number: string
  title: string
  category: 'Films & Ads' | 'Shoots & Series' | 'Studio & Sound'
  color: string
  bgLight: string
  desc: string
  tag: string
  icon: ReactNode
}

const servicesList: ServiceItem[] = [
  {
    number: '01',
    title: 'Commercial Ads',
    category: 'Films & Ads',
    color: '#e11d48',
    bgLight: '#ffe4e6',
    desc: 'High-impact broadcast and digital commercials engineered to build brand desire and drive conversion.',
    tag: 'Broadcast & Digital',
    icon: <Clapperboard size={20} />,
  },
  {
    number: '02',
    title: 'Cinematic Content Shoot',
    category: 'Films & Ads',
    color: '#2563eb',
    bgLight: '#dbeafe',
    desc: 'Ultra-high-definition cinematic visual reels with anamorphic framing, artful movement, and dramatic lighting.',
    tag: '4K Cinema Reel',
    icon: <Film size={20} />,
  },
  {
    number: '03',
    title: 'Advertisement',
    category: 'Films & Ads',
    color: '#ea580c',
    bgLight: '#ffedd5',
    desc: 'Distinctive multi-channel advertising campaigns crafted around a single unforgettable brand idea.',
    tag: 'Campaign Strategy',
    icon: <Target size={20} />,
  },
  {
    number: '04',
    title: 'Models Portfolio Shoots',
    category: 'Shoots & Series',
    color: '#9333ea',
    bgLight: '#f3e8ff',
    desc: 'Editorial model books, agency lookbooks, and high-fashion portrait sessions celebrating natural movement.',
    tag: 'Editorial & Agency',
    icon: <UserRound size={20} />,
  },
  {
    number: '05',
    title: 'Vertical Series',
    category: 'Shoots & Series',
    color: '#0891b2',
    bgLight: '#cffafe',
    desc: 'Fast-paced 9:16 cinematic series designed specifically for mobile reels, shorts, and vertical streaming.',
    tag: '9:16 Vertical Content',
    icon: <Smartphone size={20} />,
  },
  {
    number: '06',
    title: 'Web Series',
    category: 'Films & Ads',
    color: '#059669',
    bgLight: '#d1fae5',
    desc: 'Multi-episode episodic storytelling with rich character arcs, streaming episodic pacing, and grade-A color.',
    tag: 'OTT & Web Drama',
    icon: <Tv size={20} />,
  },
  {
    number: '07',
    title: 'Short Films',
    category: 'Shoots & Series',
    color: '#db2777',
    bgLight: '#fce7f3',
    desc: 'Festival-grade narrative short films exploring raw human emotion, auteur visual rhythm, and unforgettable endings.',
    tag: 'Festival Cut',
    icon: <Clapperboard size={20} />,
  },
  {
    number: '08',
    title: 'Film Production',
    category: 'Films & Ads',
    color: '#4f46e5',
    bgLight: '#e0e7ff',
    desc: 'Full-scale end-to-end production: script development, casting, location scouting, crew, and DCI-P3 mastering.',
    tag: 'Full Feature',
    icon: <Play size={20} />,
  },
  {
    number: '09',
    title: 'Graphic Design',
    category: 'Studio & Sound',
    color: '#d97706',
    bgLight: '#fef3c7',
    desc: 'Distinctive visual identities, motion titles, brand toolkits, typography systems, and key art packaging design.',
    tag: 'Identity & Typography',
    icon: <Palette size={20} />,
  },
  {
    number: '10',
    title: 'Product Shoot',
    category: 'Shoots & Series',
    color: '#ca8a04',
    bgLight: '#fef9c3',
    desc: 'Tactile macro studio photography and motion reels bringing out reflections, packaging, and luxury textures.',
    tag: 'Macro Still & Motion',
    icon: <Camera size={20} />,
  },
  {
    number: '11',
    title: 'Influencer Shoot',
    category: 'Shoots & Series',
    color: '#e05624',
    bgLight: '#fff2ea',
    desc: 'High-energy lifestyle and creator shoots tailored to capture authentic personality and massive digital engagement.',
    tag: 'Creator & Social',
    icon: <Instagram size={20} />,
  },
  {
    number: '12',
    title: 'Studio Rental',
    category: 'Studio & Sound',
    color: '#0d9488',
    bgLight: '#ccfbf1',
    desc: 'Fully equipped Bangalore production floor with soundproofing, custom backdrops, cinema lighting grids, and vanity suites.',
    tag: 'Bangalore Soundstage',
    icon: <Building2 size={20} />,
  },
  {
    number: '13',
    title: 'Podcast Production',
    category: 'Studio & Sound',
    color: '#7c3aed',
    bgLight: '#ede9fe',
    desc: 'Multi-camera 4K visual podcast recording, broadcast-grade multi-track audio, dynamic switches, and viral social cuts.',
    tag: 'Multi-Cam 4K Audio',
    icon: <Mic size={20} />,
  },
]

function Services({ onSelectService }: { onSelectService?: (serviceTitle: string) => void }) {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Films & Ads' | 'Shoots & Series' | 'Studio & Sound'>('All')
  const [isPaused, setIsPaused] = useState(false)
  const [viewMode, setViewMode] = useState<'marquee' | 'grid'>('marquee')

  const filteredServices = activeCategory === 'All'
    ? servicesList
    : servicesList.filter((s) => s.category === activeCategory)

  // Duplicate items into 2 identical halves to create a completely seamless infinite loop
  const repsPerHalf = Math.max(1, Math.ceil(10 / filteredServices.length))
  const halfList = Array.from({ length: repsPerHalf }, () => filteredServices).flat()
  const marqueeList = [...halfList, ...halfList]

  return (
    <section className="services section-pad" id="services">
      <div className="section-intro" data-reveal>
        <div>
          <Eyebrow>What we bring to the table · 13 Creative Disciplines</Eyebrow>
          <h2 className="section-title">Services.</h2>
        </div>
        <p className="section-note">
          Thirteen specialized production pathways.<br />
          From commercial television sets to soundstage engineering.
        </p>
      </div>

      {/* Filter Tabs for Ultra-Fast Navigation & Mobile Responsiveness */}
      <div className="services-filter-bar" data-reveal>
        {[
          { key: 'All', label: 'All Services (13)' },
          { key: 'Films & Ads', label: 'Films & Ads (5)' },
          { key: 'Shoots & Series', label: 'Shoots & Series (5)' },
          { key: 'Studio & Sound', label: 'Studio & Sound (3)' },
        ].map((tab) => (
          <button
            className={`service-filter-btn ${activeCategory === tab.key ? 'active' : ''}`}
            key={tab.key}
            onClick={() => setActiveCategory(tab.key as typeof activeCategory)}
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Controls Bar: Live Moving Line Status + Pause/Resume + View Toggle */}
      <div className="services-controls-bar" data-reveal>
        <span className="services-status-badge">
          <span className="live-dot" />
          <span>Continuous line · Moving right to left</span>
          <span className="services-hover-hint">(hover card to pause)</span>
        </span>

        <div className="services-actions-group">
          <button
            className={`services-action-btn ${isPaused ? 'active' : ''}`}
            onClick={() => setIsPaused(!isPaused)}
            title={isPaused ? 'Resume auto-movement' : 'Pause auto-movement'}
            type="button"
          >
            {isPaused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            className="services-action-btn"
            onClick={() => setViewMode(viewMode === 'marquee' ? 'grid' : 'marquee')}
            title="Toggle between moving line and grid view"
            type="button"
          >
            <LayoutGrid size={13} />
            <span>{viewMode === 'marquee' ? 'Grid view' : 'One line'}</span>
          </button>
        </div>
      </div>

      {/* Services Showcase: Single Line Moving Automatically from Right to Left */}
      {viewMode === 'marquee' ? (
        <div className="services-marquee-wrapper" data-reveal>
          <div className={`services-marquee-track ${isPaused ? 'is-paused' : ''}`}>
            {marqueeList.map((service, index) => (
              <article
                className="service-card-13"
                key={`${service.number}-${index}`}
                style={{ '--service-color': service.color } as React.CSSProperties}
              >
                <div className="service-card-top">
                  <span className="service-num-badge">{service.number}</span>
                  <div
                    className="service-icon-circle"
                    style={{ background: service.bgLight, color: service.color }}
                  >
                    {service.icon}
                  </div>
                </div>

                <div className="service-card-body">
                  <span className="service-tag-pill">{service.tag}</span>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>

                <div className="service-card-actions-wrap">
                  <a
                    aria-label={`Inquire about ${service.title}`}
                    className="service-card-action"
                    href="https://viyana.productions/contact"
                  >
                    <span>Book this service</span>
                    <ArrowUpRight size={15} />
                  </a>
                  {service.number === '10' && (
                    <a className="service-card-anchor-link" href="#product-shoot">
                      <span>Watch Product Videos</span>
                      <ArrowDownRight size={13} />
                    </a>
                  )}
                  {service.number === '04' && (
                    <a className="service-card-anchor-link" href="#model-shoot">
                      <span>Watch Model Films</span>
                      <ArrowDownRight size={13} />
                    </a>
                  )}
                  {service.number === '13' && (
                    <a className="service-card-anchor-link" href="#podcast-shoot">
                      <span>Explore Podcast Studio</span>
                      <ArrowDownRight size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="services-grid-13">
          {filteredServices.map((service) => (
            <article
              className="service-card-13"
              data-reveal
              key={service.number}
              style={{ '--service-color': service.color } as React.CSSProperties}
            >
              <div className="service-card-top">
                <span className="service-num-badge">{service.number}</span>
                <div
                  className="service-icon-circle"
                  style={{ background: service.bgLight, color: service.color }}
                >
                  {service.icon}
                </div>
              </div>

              <div className="service-card-body">
                <span className="service-tag-pill">{service.tag}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>

              <div className="service-card-actions-wrap">
                <a
                  aria-label={`Inquire about ${service.title}`}
                  className="service-card-action"
                  href="https://viyana.productions/contact"
                >
                  <span>Book this service</span>
                  <ArrowUpRight size={15} />
                </a>
                {service.number === '10' && (
                  <a className="service-card-anchor-link" href="#product-shoot">
                    <span>Watch Product Videos</span>
                    <ArrowDownRight size={13} />
                  </a>
                )}
                {service.number === '04' && (
                  <a className="service-card-anchor-link" href="#model-shoot">
                    <span>Watch Model Films</span>
                    <ArrowDownRight size={13} />
                  </a>
                )}
                {service.number === '13' && (
                  <a className="service-card-anchor-link" href="#podcast-shoot">
                    <span>Explore Podcast Studio</span>
                    <ArrowDownRight size={13} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="services-outro" data-reveal>
        <span>Looking for a tailored blend of multiple services? We build custom project packages.</span>
        <a className="text-link" href="https://viyana.productions/contact">Discuss your requirements <ArrowUpRight size={17} /></a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link aria-label="Viyana Productions home" className="brand-logo-link" to="/">
            <img
              alt="Viyana Productions"
              className="brand-logo-img"
              height="44"
              src="/images/viyana-logo-dark.png"
              width="170"
            />
          </Link>
          <p>Independent by nature.<br />Thoughtful by design.</p>
        </div>

        <div className="footer-column">
          <span className="footer-label">Find your way</span>
          <a href="#about">About</a>
          <a href="#model-shoot">Model shoot</a>
          <a href="#product-shoot">Product shoot</a>
          <a href="#podcast-shoot">Podcast shoot</a>
          <a href="#commercial-ads">Commercial ads</a>
          <a href="#advertisement-shoot">Advertisement</a>
          <a href="#graphic-design">Graphic design</a>
          <a href="#services">Services</a>
          <a href="https://viyana.productions/contact">Contact</a>
        </div>

        <div className="footer-column">
          <span className="footer-label">Studio Location</span>
          <strong className="footer-loc-name">Viyana Productions Studio</strong>
          <a
            className="footer-loc-address"
            href="https://www.google.com/maps/search/?api=1&query=4th+Floor,+Gopalan+Workspace,+Kathriguppe+Main+Rd,+3rd+Phase,+Banashankari+3rd+Stage,+Banashankari,+Bengaluru,+Karnataka+560085"
            rel="noopener noreferrer"
            target="_blank"
            title="Open studio location in Google Maps"
          >
            4th Floor, Gopalan Workspace,<br />
            Kathriguppe Main Rd, 3rd Phase,<br />
            Banashankari 3rd Stage, Banashankari,<br />
            Bengaluru, Karnataka 560085
            <ArrowUpRight size={12} style={{ display: 'inline', marginLeft: 4 }} />
          </a>
        </div>

        <div className="footer-column">
          <span className="footer-label">Say hello</span>
          <a href="mailto:info@viyana.productions">
            info@viyana.productions <ArrowUpRight size={13} />
          </a>
          <span>India · Working everywhere</span>
        </div>

        <div className="footer-column">
          <span className="footer-label">Follow along</span>
          <a href="https://www.instagram.com/viyana.productions?utm_source=qr&xtok=bWR1eTBxZHVpOGp3" rel="noopener noreferrer" target="_blank">
            Instagram <ArrowUpRight size={13} />
          </a>
          <a href="https://www.linkedin.com/company/viyana-production/" rel="noopener noreferrer" target="_blank">
            LinkedIn <ArrowUpRight size={13} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Viyana Productions</span>
        <span>Bangalore, Karnataka · Made with intention, in India.</span>
        <a href="#home">Back to the beginning <ArrowRight size={14} /></a>
      </div>
    </footer>
  )
}

function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  if (!project) {
    return <main className="not-found"><Eyebrow>Nothing here just yet</Eyebrow><h1>That story isn't in the edit.</h1><Link className="text-link" to="/"><ArrowLeft size={17} /> Back to home</Link></main>
  }
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <main className="project-detail">
      <div className="detail-intro">
        <Link className="text-link" to="/"><ArrowLeft size={16} /> Back to home</Link>
        <Eyebrow>{project.category} · {project.year}</Eyebrow>
        <h1>{project.name}<span>.</span></h1>
        <p>{project.description}</p>
      </div>
      <div className="detail-image"><img alt={project.imageAlt} src={project.image} /></div>
      <div className="detail-copy">
        <Eyebrow>A little about this one</Eyebrow>
        <h2>A good story can begin anywhere.</h2>
        <p>{project.description} We worked together to find the point of view, bring the right people into the room, and make something worth spending a little time with.</p>
        <a className="text-link" href="https://viyana.productions/contact">Have a story of your own? <ArrowUpRight size={17} /></a>
      </div>
      <Link className="next-project" to={`/work/${nextProject.slug}`}>
        <img alt="" loading="lazy" src={nextProject.image} />
        <span className="next-project-shade" />
        <span className="next-project-copy"><span>Up next · {nextProject.category}</span><strong>{nextProject.name}</strong><span>Meet the next story <ArrowUpRight size={15} /></span></span>
      </Link>
    </main>
  )
}

function HomePage() {
  const handleSelectService = () => {
    window.location.href = 'https://viyana.productions/contact'
  }

  return (
    <main className="home-page">
      <Hero />
      <About />
      <div className="luxury-section-divider" />
      <ModelShoot />
      <ProductShoot />
      <PodcastShoot onSelectService={handleSelectService} />
      <CommercialAdsShoot />
      <AdvertisementShoot onSelectService={handleSelectService} />
      <GraphicDesignShoot />
      <Services onSelectService={handleSelectService} />
      <div className="luxury-section-divider" />
    </main>
  )
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const isTouchMobile = window.innerWidth <= 768 || ('ontouchstart' in window && window.innerWidth <= 1024)
    let lenis: Lenis | null = null
    let update: ((time: number) => void) | null = null

    // On desktop pointer devices, enable smooth mouse wheel lerp.
    // On mobile touchscreens, native 120Hz momentum scrolling provides 0ms touch latency and zero jank.
    if (!isTouchMobile) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
      lenis.on('scroll', ScrollTrigger.update)
      update = (time: number) => lenis?.raf(time * 1000)
      gsap.ticker.add(update)
      gsap.ticker.lagSmoothing(0)
    }

    const context = gsap.context(() => {
      // Refresh ScrollTrigger once images settle and keep media containers immediately visible
      // so galleries/videos are never left hidden on fast scroll or layout shifts.
      const handleMediaRefresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', handleMediaRefresh)

      // 1. Headings: Subtle glide without hiding galleries
      gsap.utils.toArray<HTMLElement>('.model-shoot-heading, .product-shoot-heading, .podcast-shoot-heading, .commercial-ads-heading, .influencer-shoot-heading, .advertisement-shoot-heading, .about-heading, .contact-heading, .section-intro').forEach((heading) => {
        const leftEl = heading.querySelector('div:first-child') || heading
        gsap.from(leftEl, {
          y: 18,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: heading, start: 'top 95%', once: true },
        })
      })

      // 2. Luxury Section Dividers: Expand outward from center
      gsap.from('.luxury-section-divider', {
        scaleX: 0,
        transformOrigin: 'center center',
        duration: 0.85,
        ease: 'power2.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.luxury-section-divider', start: 'top 95%', once: true },
      })

      return () => {
        window.removeEventListener('load', handleMediaRefresh)
      }
    }, rootRef)

    return () => {
      context.revert()
      if (update) gsap.ticker.remove(update)
      if (lenis) lenis.destroy()
    }
  }, [])

  return (
    <div ref={rootRef}>
      <Navigation />
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<ProjectDetail />} path="/work/:slug" />
        <Route element={<ProjectDetail />} path="*" />
      </Routes>
      <Footer />
    </div>
  )
}
