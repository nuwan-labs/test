import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Ratha — Pre-loved vehicles, honestly checked",
    short_name: "Ratha",
    description: "Buy, sell and finance inspected bikes, three-wheelers and cars.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f3f5f4",
    theme_color: "#031c15",
    categories: ["shopping", "business"],
    icons: [
      { src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icons/maskable.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Browse vehicles", url: "/vehicles", icons: [{ src: "/icons/icon.svg", sizes: "any" }] },
      { name: "Sell my vehicle", url: "/sell", icons: [{ src: "/icons/icon.svg", sizes: "any" }] },
      { name: "Staff portal", url: "/admin", icons: [{ src: "/icons/icon.svg", sizes: "any" }] },
    ],
  };
}
