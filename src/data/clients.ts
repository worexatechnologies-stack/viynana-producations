export interface ClientPartner {
  id: string;
  name: string;
  logo: string;
}

export interface ClientMarqueeCard {
  id: string;
  name: string;
  logo: string;
  bgClass: string;
  glowClass?: string;
}

export const clientMarqueeCards: ClientMarqueeCard[] = [
  {
    id: "taashi",
    name: "TAASHI",
    logo: "/images/clients/taashi.png",
    bgClass: "bg-white border-2 border-[#ff7a29]",
  },
  {
    id: "triadic",
    name: "TRIADIC",
    logo: "/images/clients/triadic.png",
    bgClass: "bg-white border-2 border-[#ff7a29]",
  },
  {
    id: "nexby-iq",
    name: "NexBy IQ",
    logo: "/images/clients/nexby-iq.png",
    bgClass: "bg-white border-2 border-[#ff7a29]",
  },
];

export const clientLogos: ClientPartner[] = [
  {
    id: "taashi",
    name: "TAASHI",
    logo: "/images/clients/taashi.png",
  },
  {
    id: "triadic",
    name: "TRIADIC",
    logo: "/images/clients/triadic.png",
  },
  {
    id: "nexby-iq",
    name: "NexBy IQ",
    logo: "/images/clients/nexby-iq.png",
  },
];

export const clients = [
  "TAASHI",
  "TRIADIC",
  "NexBy IQ",
];


