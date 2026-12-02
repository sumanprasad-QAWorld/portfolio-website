"use client";

import { useEffect } from "react";

const TASTE_MODULES = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
  "/assets/diagrams/mount.js",
];

export function TasteScripts() {
  useEffect(() => {
    document.documentElement.classList.add("m-enter", "mo-js");

    for (const src of TASTE_MODULES) {
      if (document.querySelector(`script[data-taste-src="${src}"]`)) continue;
      const script = document.createElement("script");
      script.type = "module";
      script.src = src;
      script.dataset.tasteSrc = src;
      document.body.appendChild(script);
    }
  }, []);

  return null;
}
