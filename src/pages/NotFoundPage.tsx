import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFoundPage() {
  return (
    <main className="bg-[#fbfaf8] min-h-screen text-[#20201e] flex flex-col selection:bg-[#111827] selection:text-white">
      <SEO
        title="404 - Page Not Found | Viyana Productions"
        description="The page you are looking for does not exist. Explore Viyana Productions to discover our films, commercials, and creative services."
        robots="noindex, nofollow"
      />
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-8xl sm:text-9xl font-serif text-[#111827] tracking-tighter mb-4">404</h1>
        <p className="text-xs font-mono uppercase tracking-widest text-[#55534e] mb-8">Page Not Found</p>
        <Link 
          to="/"
          className="px-6 py-3 rounded-full bg-[#111827] text-white font-mono text-xs uppercase tracking-widest font-bold hover:bg-neutral-800 transition-all"
        >
          Return Home
        </Link>
      </div>
      <Footer />
    </main>
  );
}
