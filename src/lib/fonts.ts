import { IBM_Plex_Mono, IBM_Plex_Sans, Noto_Sans_Sinhala, Noto_Sans_Tamil } from "next/font/google";

// Carbon-style type: IBM Plex Sans (variable weight) + IBM Plex Mono, self-hosted by next/font (CSP font-src 'self').
// Plex has no Sinhala/Tamil, so Noto fills those glyphs; they are not preloaded and only load when used (unicode-range).
const plexSans = IBM_Plex_Sans({ variable: "--font-plex-sans", subsets: ["latin"], weight: "variable" });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500", "600"] });
const notoSinhala = Noto_Sans_Sinhala({ variable: "--font-sinhala", subsets: ["sinhala"], preload: false });
const notoTamil = Noto_Sans_Tamil({ variable: "--font-tamil", subsets: ["tamil"], preload: false });

export const fontVariables = [plexSans, plexMono, notoSinhala, notoTamil].map((f) => f.variable).join(" ");
