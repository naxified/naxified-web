import type { StaticImageData } from "next/image";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA3 from "@/assets/home/avatars/a3.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import avatarsA6 from "@/assets/home/avatars/a6.webp";
import avatarsA7 from "@/assets/home/avatars/a7.webp";
import videoReviewsV1b from "@/assets/home/video-reviews/v1b.webp";
import videoReviewsV2b from "@/assets/home/video-reviews/v2b.webp";
import videoReviewsV3 from "@/assets/home/video-reviews/v3.webp";
import videoReviewsV4 from "@/assets/home/video-reviews/v4.webp";
import videoReviewsV5b from "@/assets/home/video-reviews/v5b.webp";
import videoReviewsV6 from "@/assets/home/video-reviews/v6.webp";
import videoReviewsV7 from "@/assets/home/video-reviews/v7.webp";

// Client video reviews, in carousel order. Each opens on Vimeo. The highlight is the phrase the
// design sets in green; framing nudges the poster crop (--z zoom, --ox/--oy focus).
export type VideoReview = {
  name: string;
  role: string;
  // How the play link names the speaker ("Watch a client’s video review"), when not by name.
  spokenName?: string;
  quote: { before: string; highlight: string; after: string };
  detail: string;
  avatar: StaticImageData;
  poster: StaticImageData;
  videoUrl: string;
  // Landscape videos get the wide card.
  landscape: boolean;
  framing: { z: string; ox?: string; oy?: string };
};

export const HOME_VIDEO_REVIEWS: VideoReview[] = [
  {
    name: "Christopher Yearian",
    role: "Mortgage Loan Officer, Georgia",
    quote: { before: "I was ", highlight: "completely floored and blown away", after: " with what he came up with.”" },
    detail: "After a few weeks of going back and forth and with clear communication and due diligence … Job well done.",
    avatar: avatarsA1,
    poster: videoReviewsV1b,
    videoUrl: "https://vimeo.com/1150359541",
    landscape: true,
    framing: { z: "1.08" },
  },
  {
    name: "Cindy Placid",
    role: "Rise To Prosperity · Client For 3 Years",
    quote: { before: "He really, really, really ", highlight: "nailed what I wanted", after: " on my website.”" },
    detail: "Habib is very reliable. He communicates with you at every turn.",
    avatar: avatarsA5,
    poster: videoReviewsV5b,
    videoUrl: "https://vimeo.com/1150359567",
    landscape: false,
    framing: { z: "1.1", oy: "22%" },
  },
  {
    name: "Dwain William",
    role: "Tier 1 Education",
    quote: { before: "Best website designer ", highlight: "in the land!", after: "”" },
    detail: "This is the second website that Habib designed, and he is by far the most talented and professional designer I have ever worked with.",
    avatar: avatarsA2,
    poster: videoReviewsV2b,
    videoUrl: "https://vimeo.com/1150359618",
    landscape: true,
    framing: { z: "1" },
  },
  {
    name: "Victor",
    role: "Wooden Edibles",
    quote: { before: "He does amazing work. He’s on time, ", highlight: "gets things done.", after: "”" },
    detail: "He was on vacation, I reached out to him. He was on it and got it taken care of immediately.",
    avatar: avatarsA3,
    poster: videoReviewsV3,
    videoUrl: "https://vimeo.com/1150359429",
    landscape: false,
    framing: { z: "1" },
  },
  {
    name: "Shane",
    role: "App Website Refresh",
    quote: { before: "He worked in an ", highlight: "incredibly fast manner", after: " without sacrificing quality.”" },
    detail: "I will use Habib again for any kind of development work.",
    avatar: avatarsA4,
    poster: videoReviewsV4,
    videoUrl: "https://vimeo.com/1150359592",
    landscape: true,
    framing: { z: "1.08" },
  },
  {
    name: "Greg",
    role: "Social Media Marketing Agency Owner",
    quote: { before: "His pricing is ", highlight: "unbeatable", after: " … a high level of integrity and trust.”" },
    detail: "He’s been working with me … to develop 6 different websites for various different clients in different industries.",
    avatar: avatarsA6,
    poster: videoReviewsV6,
    videoUrl: "https://vimeo.com/1150359513",
    landscape: false,
    framing: { z: "1.4" },
  },
  {
    name: "Website Client",
    role: "Video Review",
    spokenName: "a client",
    quote: { before: "The website came out ", highlight: "exactly how I wanted it to.", after: "”" },
    detail: "Your professionalism and your communication is like next to no other. You are a true professional in everything you do.",
    avatar: avatarsA7,
    poster: videoReviewsV7,
    videoUrl: "https://vimeo.com/1150359495",
    landscape: false,
    framing: { z: "1.1" },
  },
];
