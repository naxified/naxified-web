// The only place GSAP plugins are registered (client request: the site's motion runs on GSAP). Import gsap,
// ScrollTrigger and useGSAP from here, never from "gsap" directly, and only from "use client" files.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase, SplitText);

// House eases, named by intent: a fast start and a long settle for things arriving, a symmetric one for moves.
CustomEase.create("nx.reveal", "M0,0 C0.16,1 0.3,1 1,1");
CustomEase.create("nx.inOut", "M0,0 C0.65,0 0.35,1 1,1");

gsap.defaults({ ease: "nx.reveal", duration: 1 });

if (typeof window !== "undefined") {
  // phones: the address bar showing and hiding is not a resize worth re-measuring every trigger for
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger, CustomEase, SplitText, useGSAP };
