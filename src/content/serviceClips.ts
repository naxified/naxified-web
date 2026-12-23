import type { StaticImageData } from "next/image";
import automation from "@/assets/services/glass/automation.webp";
import brand from "@/assets/services/glass/brand.webp";
import development from "@/assets/services/glass/development.webp";
import ecommerce from "@/assets/services/glass/ecommerce.webp";
import seo from "@/assets/services/glass/seo.webp";
import uiUx from "@/assets/services/glass/ui-ux.webp";

// The glass object that stands for each service in the desktop menu (client request, 22 Dec, after zoolatech.com and
// euristiq.com; sky blue at their word). Each is a short loop rendered in Blender with real refraction, and its first
// frame as a still. The Blender source is scripts/glass/. `import.meta.url` gives the films hashed names, like images.
export type ServiceClip = { still: StaticImageData; film: string };

export const SERVICE_CLIPS = {
  brand: {
    still: brand,
    film: new URL("../media/services/brand.mp4", import.meta.url).href,
  },
  uiUx: {
    still: uiUx,
    film: new URL("../media/services/ui-ux.mp4", import.meta.url).href,
  },
  development: {
    still: development,
    film: new URL("../media/services/development.mp4", import.meta.url).href,
  },
  ecommerce: {
    still: ecommerce,
    film: new URL("../media/services/ecommerce.mp4", import.meta.url).href,
  },
  seo: {
    still: seo,
    film: new URL("../media/services/seo.mp4", import.meta.url).href,
  },
  automation: {
    still: automation,
    film: new URL("../media/services/automation.mp4", import.meta.url).href,
  },
} satisfies Record<string, ServiceClip>;
