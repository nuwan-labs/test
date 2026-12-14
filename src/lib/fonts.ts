import { Geist, Geist_Mono, Noto_Sans_Sinhala, Noto_Sans_Tamil } from "next/font/google";

// Self-hosted at build time by next/font (CSP font-src 'self' stays intact).
// Sinhala/Tamil faces are not preloaded: the browser fetches them only when those glyphs render (unicode-range).
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const notoSinhala = Noto_Sans_Sinhala({ variable: "--font-sinhala", subsets: ["sinhala"], preload: false });
const notoTamil = Noto_Sans_Tamil({ variable: "--font-tamil", subsets: ["tamil"], preload: false });

export const fontVariables = [geistSans, geistMono, notoSinhala, notoTamil].map((f) => f.variable).join(" ");
