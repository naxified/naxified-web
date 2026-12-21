import type { StaticImageData } from "next/image";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA3 from "@/assets/home/avatars/a3.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import avatarsA6 from "@/assets/home/avatars/a6.webp";
import avatarsA7 from "@/assets/home/avatars/a7.webp";
import reviewersAhmedKhalaf from "@/assets/home/reviewers/ahmed-khalaf.webp";
import reviewersAnamariasavin from "@/assets/home/reviewers/anamariasavin.webp";
import reviewersDwaynedwilliams from "@/assets/home/reviewers/dwaynedwilliams.webp";
import reviewersKorstone from "@/assets/home/reviewers/korstone.webp";
import reviewersLoucoghlan from "@/assets/home/reviewers/loucoghlan.webp";
import reviewersRcsmit09 from "@/assets/home/reviewers/rcsmit09.webp";
import videoReviewsV1b from "@/assets/home/video-reviews/v1b.webp";
import videoReviewsV2b from "@/assets/home/video-reviews/v2b.webp";
import videoReviewsV3 from "@/assets/home/video-reviews/v3.webp";
import videoReviewsV4 from "@/assets/home/video-reviews/v4.webp";
import videoReviewsV5b from "@/assets/home/video-reviews/v5b.webp";
import videoReviewsV6 from "@/assets/home/video-reviews/v6.webp";
import videoReviewsV7 from "@/assets/home/video-reviews/v7.webp";

// The Reviews page's reviews, word for word as the "Reviews" artboard quotes them: the seven on camera and the
// written ones, with usernames exactly as clients left them on the platforms where they reviewed us.

export type CameraReview = {
  name: string;
  role: string;
  quote: string;
  detail: string;
  avatar: StaticImageData;
  poster: StaticImageData;
  videoUrl: string;
  // how long the video runs, for screen readers
  length: string;
};

export const CAMERA_REVIEWS: CameraReview[] = [
  {
    name: "Greg",
    role: "Social Media Marketing Agency Owner",
    quote: "“His pricing is unbeatable … a high level of integrity and trust.”",
    detail: "He’s been working with me … to develop 6 different websites for various different clients in different industries.",
    avatar: avatarsA6,
    poster: videoReviewsV6,
    videoUrl: "https://vimeo.com/1150359513",
    length: "1 minute 26 seconds",
  },
  {
    name: "Christopher Yearian",
    role: "Mortgage Loan Officer, Georgia",
    quote: "“I was completely floored and blown away with what he came up with.”",
    detail: "After a few weeks of going back and forth and with clear communication and due diligence … Job well done.",
    avatar: avatarsA1,
    poster: videoReviewsV1b,
    videoUrl: "https://vimeo.com/1150359541",
    length: "2 minutes 37 seconds",
  },
  {
    name: "Cindy Placid",
    role: "Rise To Prosperity · Client For 3 Years",
    quote: "“He really, really, really nailed what I wanted on my website.”",
    detail: "Habib is very reliable. He communicates with you at every turn.",
    avatar: avatarsA5,
    poster: videoReviewsV5b,
    videoUrl: "https://vimeo.com/1150359567",
    length: "2 minutes 17 seconds",
  },
  {
    name: "Dwain William",
    role: "Tier 1 Education",
    quote: "“Best website designer in the land!”",
    detail: "This is the second website that Habib designed, and he is by far the most talented and professional designer I have ever worked with.",
    avatar: avatarsA2,
    poster: videoReviewsV2b,
    videoUrl: "https://vimeo.com/1150359618",
    length: "58 seconds",
  },
  {
    name: "Victor",
    role: "Wooden Edibles",
    quote: "“He does amazing work. He’s on time, gets things done.”",
    detail: "He was on vacation, I reached out to him. He was on it and got it taken care of immediately.",
    avatar: avatarsA3,
    poster: videoReviewsV3,
    videoUrl: "https://vimeo.com/1150359429",
    length: "1 minute 36 seconds",
  },
  {
    name: "Shane",
    role: "App Website Refresh",
    quote: "“He worked in an incredibly fast manner without sacrificing quality.”",
    detail: "I will use Habib again for any kind of development work.",
    avatar: avatarsA4,
    poster: videoReviewsV4,
    videoUrl: "https://vimeo.com/1150359592",
    length: "1 minute 47 seconds",
  },
  {
    name: "Website Client",
    role: "Video Review",
    quote: "“The website came out exactly how I wanted it to.”",
    detail: "Your professionalism and your communication is like next to no other. You are a true professional in everything you do.",
    avatar: avatarsA7,
    poster: videoReviewsV7,
    videoUrl: "https://vimeo.com/1150359495",
    length: "35 seconds",
  },
];

// The Vimeo link of a camera review, by the reviewer's name: the Reviews banner and the featured review link the same
// videos, so they read them from here (where Sanity will) instead of repeating the addresses. A name not in the list
// fails the build, never a link.
export function cameraReviewVideo(name: string): string {
  const review = CAMERA_REVIEWS.find((item) => item.name === name);
  if (!review) throw new Error(`No camera review for "${name}"`);
  return review.videoUrl;
}

export type WrittenReview = {
  name: string;
  quote: string;
  // what the work was, or that they came back
  tag?: "Website Design" | "Repeat Client";
  // the reviewer's photo; without one their first letter stands in
  photo?: StaticImageData;
};

// In the artboard's three columns: the first column opens with the overall rating, the second ends with the
// call to start a project.
export const WRITTEN_COLUMNS: WrittenReview[][] = [
  [
    {
      name: "Ahmed Khalaf",
      quote: "“This is the second time to order from Habib, he is a very professional person and has a lot of patience. I highly recommend him.”",
      tag: "Repeat Client",
      photo: reviewersAhmedKhalaf,
    },
    { name: "Corinthus01", quote: "“Great Service. Will use again. Highly recommend.”" },
  ],
  [
    {
      name: "rcsmit09",
      quote:
        "“Naxified is a true gem in the world of website design, delivering work that’s not just visually appealing but meticulous in detail and beyond what you’d expect! His proactive communication, lightning-fast response, and punctuality in delivery are unparalleled.”",
      tag: "Website Design",
      photo: reviewersRcsmit09,
    },
    {
      name: "anamariasavin",
      quote:
        "“Habib has been amazing!!! Highly recommend his services. Habib, thank you for listening to my requirements … I am forever grateful for your help. Cannot wait to work with you again.”",
      tag: "Website Design",
      photo: reviewersAnamariasavin,
    },
  ],
  [
    {
      name: "korstone",
      quote:
        "“Really like the design provided, it’s exactly what I was looking for. Working with Habib was great. The site is exactly what I was looking for design-wise and quite functional! Would certainly work with him again.”",
      tag: "Website Design",
      photo: reviewersKorstone,
    },
    {
      name: "dwaynedwilliams",
      quote:
        "“Best website designer in the land! This is the second website that Habib designed, and he is by far the most talented and professional designer I have ever worked with. … You won’t be disappointed!”",
      tag: "Repeat Client",
      photo: reviewersDwaynedwilliams,
    },
    {
      name: "loucoghlan",
      quote:
        "“Habib was brilliant. Highly recommend. So patient with all my requests & so dedicated to the wishes of the customer. Thank you so much, Naxified.”",
      tag: "Website Design",
      photo: reviewersLoucoghlan,
    },
  ],
];
