import { ArrowUpRight } from "lucide-react";

const podcastYoutubeVideos = [
  {
    id: "TxPzxJCl37o",
    src: "https://www.youtube.com/embed/TxPzxJCl37o?si=8h2XT5mSPGRIxd7-",
  },
  {
    id: "ot6-O-UoyVk",
    src: "https://www.youtube.com/embed/ot6-O-UoyVk?si=lRp90muWFq_x-zay",
  },
];

const podcastInstagramReels = [
  {
    id: "De6xjqugCR8",
    url: "https://www.instagram.com/reel/De6xjqugCR8/?exln=MTVvNWV4dzJ3dnhodg==",
  },
  {
    id: "De1xXjtjK8R",
    url: "https://www.instagram.com/reel/De1xXjtjK8R/?exln=MW9xOTMzcXVidHZjdg==",
  },
];

/**
 * Renders the Podcast Shoot YouTube episode embeds and Instagram reel embeds cleanly.
 */
export default function PodcastEmbedsSection() {
  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Row 1: YouTube Podcast Episodes (2-Column 16:9 Embeds) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {podcastYoutubeVideos.map((video) => (
          <div
            key={video.id}
            className="w-full rounded-2xl overflow-hidden bg-black border border-[#e7e6e2] shadow-[0_14px_34px_rgba(0,0,0,0.08)]"
          >
            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={video.src}
                title={`Podcast YouTube Episode ${video.id}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Row 2: Instagram Podcast Reels (Side-by-Side Vertical Embeds) */}
      <div className="flex flex-wrap items-start justify-center gap-6 sm:gap-8">
        {podcastInstagramReels.map((reel) => (
          <div
            key={reel.id}
            className="w-full max-w-[320px] rounded-2xl overflow-hidden bg-black border border-[#e7e6e2] shadow-[0_14px_34px_rgba(0,0,0,0.08)] flex flex-col"
          >
            <div className="relative w-full h-[480px] overflow-hidden bg-black">
              <iframe
                src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                title={`Podcast Instagram Reel ${reel.id}`}
                loading="lazy"
                scrolling="no"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                className="w-full h-full min-h-[480px] border-0 bg-black block"
              />
            </div>
            <a
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-4 bg-[#111827] hover:bg-black text-white text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
            >
              <span>Watch on Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
