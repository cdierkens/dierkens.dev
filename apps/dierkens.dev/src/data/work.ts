import type { TechMarkKey } from "./tech-marks";

export interface WorkEntry {
  readonly description: string;
  readonly favicon: string;
  readonly href: string;
  readonly id?: string;
  readonly name: string;
  readonly tech: readonly TechMarkKey[];
}

export interface WorkCategory {
  readonly entries: readonly WorkEntry[];
  readonly id: string;
  readonly label: string;
}

export const workCategories: readonly WorkCategory[] = [
  {
    id: "apps-and-tools",
    label: "Apps and tools",
    entries: [
      {
        id: "pokedojo",
        name: "PokeDojo",
        favicon: "/images/work/pokedojo.svg",
        description:
          "Pokémon TCG tools for card search, deck legality checks, and match prep.",
        href: "https://pokedojo.pro/",
        tech: ["react", "typescript", "tailwindcss", "firebase", "googlecloud"],
      },
      {
        name: "Basement of Stinkology",
        favicon: "/images/work/basement-of-stinkology.png",
        description: "Sign-in gated movie watchlist and viewing tracker.",
        href: "https://basementofstinkology.app/",
        tech: ["nuxt", "vue", "tailwindcss", "prisma", "firebase"],
      },
    ],
  },
  {
    id: "client-sites",
    label: "Client sites",
    entries: [
      {
        name: "Bluebird Cabinetry and Design",
        favicon: "/images/work/bluebird-cabinetry-and-design.png",
        description:
          "Cabinetry design, sales, and 3D space planning site for a Cincinnati studio.",
        href: "https://bluebirdcabinetryanddesign.com/",
        tech: ["nextjs", "react", "sanity", "tailwindcss", "vercel"],
      },
    ],
  },
  {
    id: "how-i-work",
    label: "How I work",
    entries: [
      {
        name: "Dierkens Agent Skills",
        favicon: "/images/work/dierkens-agent-skills.svg",
        description:
          "Public docs and CLI for a personal agent skills library and evidence-backed software workflow.",
        href: "https://skills.dierkens.dev/",
        tech: ["vite", "typescript", "effect", "cloudflare"],
      },
    ],
  },
];
