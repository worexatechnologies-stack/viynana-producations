import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What video production services does Viyana Productions offer in Bengaluru?",
    answer:
      "Viyana Productions offers corporate video production, product videos, industrial films, brand films, commercials, documentaries, and social media video content in Bengaluru and across India.",
  },
  {
    question: "Does Viyana Productions provide corporate video production in Bengaluru?",
    answer:
      "Yes. Viyana Productions provides corporate video production in Bengaluru, including concept development, scripting, filming, editing, color grading, sound design, and final video delivery.",
  },
  {
    question: "Does Viyana Productions create product videos for businesses?",
    answer:
      "Yes. We create professional product videos that showcase product features, benefits, applications, and brand value for websites, advertisements, social media, and digital marketing campaigns.",
  },
  {
    question: "Does Viyana Productions offer industrial video production?",
    answer:
      "Yes. We create industrial videos for manufacturing companies, factories, infrastructure businesses, technology companies, and other industrial sectors.",
  },
  {
    question: "Does Viyana Productions handle the complete video production process?",
    answer:
      "Yes. Viyana Productions can manage the complete video production process, including concept development, scripting, pre-production, filming, editing, color grading, sound design, motion graphics, and final delivery.",
  },
  {
    question: "How much does video production cost in Bengaluru?",
    answer:
      "The cost of video production in Bengaluru depends on the video type, concept, script, location, production duration, crew, equipment, actors, and post-production requirements. Viyana Productions provides customized quotes based on each project's requirements.",
  },
  {
    question: "Does Viyana Productions work with startups and small businesses?",
    answer:
      "Yes. Viyana Productions works with startups, small businesses, growing companies, and established brands, creating video solutions based on their objectives, audience, and budget.",
  },
  {
    question: "Does Viyana Productions provide video production services across India?",
    answer:
      "Yes. Viyana Productions is based in Bengaluru, Karnataka, and can undertake video production projects across India depending on the project requirements.",
  },
  {
    question: "Can Viyana Productions create videos for social media and digital marketing?",
    answer:
      "Yes. We create short-form videos, promotional videos, product videos, brand content, and advertising creatives for platforms such as Instagram, YouTube, websites, and digital campaigns.",
  },
  {
    question: "How can I hire Viyana Productions for a video project?",
    answer:
      "Contact Viyana Productions with your project requirements, video type, location, timeline, and budget. Our team can discuss your goals and recommend a suitable production approach.",
  },
];

function FaqColumn({
  items,
  offset,
  openIndex,
  onToggle,
}: {
  items: typeof faqs;
  offset: number;
  openIndex: number | null;
  onToggle: (index: number) => void;
}) {
  return (
    <div className="space-y-3.5">
      {items.map((faq, idx) => {
        const index = offset + idx;
        const isOpen = openIndex === index;

        return (
          <div
            key={faq.question}
            className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
              isOpen
                ? "border-l-4 border-l-[#ca8a04] border-[#d6d3cb] bg-[#fbfaf8] shadow-[0_10px_28px_rgba(0,0,0,0.05)]"
                : "border-[#e7e6e2] bg-white hover:border-[#d6d3cb] hover:bg-[#fbfaf8]/60 shadow-[0_4px_14px_rgba(0,0,0,0.02)]"
            }`}
          >
            <button
              onClick={() => onToggle(index)}
              type="button"
              className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-start gap-3 sm:gap-3.5">
                <span className="font-mono text-xs text-[#111827] font-bold px-2 py-0.5 rounded bg-[#f4f3f0] border border-[#e7e6e2] pt-0.5 shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm sm:text-base font-semibold text-[#111827] tracking-tight leading-snug">
                  {faq.question}
                </span>
              </div>
              <div
                className={`p-1.5 rounded-full border shrink-0 transition-colors duration-300 mt-0.5 ml-2 ${
                  isOpen
                    ? "bg-[#111827] border-[#111827] text-white"
                    : "bg-[#f4f3f0] border-[#e7e6e2] text-[#55534e]"
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-white" : ""
                  }`}
                />
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="bg-white text-[#4b5563] px-5 py-4 sm:px-6 text-xs sm:text-sm leading-relaxed border-t border-[#e7e6e2]">
                    <p className="text-[#4b5563] font-light leading-relaxed pl-7 sm:pl-9">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Shared FAQ accordion section used across Home and About pages.
 */
export default function FaqSection({ bgClass = "bg-white" }: { bgClass?: string }) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faqs"
      className={`relative w-full py-8 sm:py-12 px-5 sm:px-8 lg:px-16 border-t border-[#e7e6e2] overflow-hidden ${bgClass}`}
    >
      <div className="max-w-7xl mx-auto space-y-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#55534e] block mb-2.5 font-semibold px-3 py-1 rounded-full bg-[#f7f6f3] border border-[#e7e6e2] w-fit mx-auto">
            FAQ
          </span>
          <h2 className="section-title">
            Frequently Asked <em>Questions.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start">
          <FaqColumn
            items={faqs.slice(0, 5)}
            offset={0}
            openIndex={openFaqIndex}
            onToggle={handleToggle}
          />
          <FaqColumn
            items={faqs.slice(5, 10)}
            offset={5}
            openIndex={openFaqIndex}
            onToggle={handleToggle}
          />
        </div>
      </div>
    </section>
  );
}
