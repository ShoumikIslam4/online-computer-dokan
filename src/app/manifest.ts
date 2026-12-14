import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Easy Store, Online Computer Dokan, Rangpur",
    short_name: "Easy Store",
    description:
      "Print, ছবি, ফর্ম, সব কাজ এক জায়গায়। বাসা থেকেই order করুন, দাম আগেই জানুন।",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F5",
    theme_color: "#1E5B3F",
    lang: "bn",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
