import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "AutoNest — Pre-owned vehicles",
    short_name: "AutoNest",
    description: "Buy, sell and finance inspected bikes, three-wheelers and cars.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f6f7f9",
    theme_color: "#1f55d6",
    categories: ["shopping", "business"],
    icons: [
      { src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icons/maskable.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcuts: [
      { name: "Browse vehicles", url: "/vehicles", icons: [{ src: "/icons/icon.svg", sizes: "any" }] },
      { name: "Sell my vehicle", url: "/sell", icons: [{ src: "/icons/icon.svg", sizes: "any" }] },
      { name: "Staff portal", url: "/admin", icons: [{ src: "/icons/icon.svg", sizes: "any" }] },
    ],
  };
}
