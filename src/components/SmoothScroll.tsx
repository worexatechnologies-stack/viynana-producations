import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import "lenis/dist/lenis.css";
import { ReactNode, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

// Detect small mobile/tablet touchscreens — keep desktop wheel lerp enabled even on touch-capable laptops (matching portfolio)
const checkIsTouchMobile = (): boolean => {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  return (
    window.innerWidth <= 768 ||
    ("ontouchstart" in window && window.innerWidth <= 1024)
  );
};

function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(() => checkIsTouchMobile());

  useEffect(() => {
    const onResize = () => {
      setIsTouch(checkIsTouchMobile());
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return isTouch;
}

function ScrollBridge() {
  const { pathname } = useLocation();
  const lenis = useLenis();

  // Instant scroll reset on route change
  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, lenis]);

  return null;
}

// Fallback for touch devices — just resets scroll on route change
function TouchScrollBridge({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return <>{children}</>;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const isTouch = useIsTouchDevice();

  // On touch/mobile devices, skip Lenis entirely — native scroll is smoother
  if (isTouch) {
    return <TouchScrollBridge>{children}</TouchScrollBridge>;
  }

  return (
    <ReactLenis
      ref={lenisRef}
      root
      autoRaf={true}
      options={{
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        infinite: false,
        orientation: "vertical",
        gestureOrientation: "vertical",
      }}
    >
      <ScrollBridge />
      {children}
    </ReactLenis>
  );
}
