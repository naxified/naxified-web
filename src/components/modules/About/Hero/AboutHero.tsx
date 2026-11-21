import Image from "next/image";
import reelCayman from "@/assets/about/reel/cayman.webp";
import reelCulturefit from "@/assets/about/reel/culturefit.webp";
import reelFluffy from "@/assets/about/reel/fluffy.webp";
import reelGpa from "@/assets/about/reel/gpa.webp";
import reelGrace from "@/assets/about/reel/grace.webp";
import reelNoble from "@/assets/about/reel/noble.webp";
import reelPrestige from "@/assets/about/reel/prestige.webp";
import { PageHero } from "@/components/shared/PageHero/PageHero";
import { ROUTES } from "@/lib/routes";

const REEL = [
  { image: reelGpa, alt: "Homepage designed by Naxified for GPA LLP, an accounting firm in Edmonton" },
  { image: reelNoble, alt: "Homepage designed by Naxified for Noble Smile, a dental practice in Katy, Texas" },
  { image: reelFluffy, alt: "Homepage designed by Naxified for Fluffy Puppy, a mobile pet grooming salon" },
  { image: reelCulturefit, alt: "Homepage designed by Naxified for CultureFit, a recruiting firm in Chicago" },
  { image: reelGrace, alt: "Homepage designed by Naxified for Grace Dental in Framingham, Massachusetts" },
  { image: reelCayman, alt: "Homepage designed by Naxified for Cayman Exquisite Excursions, a travel company" },
  { image: reelPrestige, alt: "Homepage designed by Naxified for Prestige Staffing, a staffing agency" },
];

// 1 Hero: the inner pages' banner (asked by the client) with the artboard's copy and its "See Our Work"
// button, then the artboard's reel of recent homepages running under it. The reel runs twice over so it loops;
// the second run is hidden from screen readers.
export function AboutHero() {
  return (
    <>
      <PageHero
        crumb="About Us"
        title="The Digital Partner Behind"
        accent="Growing Businesses."
        lead="Since 2020, we've helped businesses in six countries look established, get found online and run smarter, with brands, websites and systems built to bring in clients."
        secondary={{ label: "See Our Work", href: ROUTES.projects, icon: "arrow-right" }}
      />
      <div className="xa-reel" role="region" aria-label="Recent websites by Naxified">
        <div className="trk">
          {[0, 1].map((copy) =>
            REEL.map((site) => (
              <figure key={`${copy}-${site.alt}`}>
                <Image src={site.image} alt={copy ? "" : site.alt} aria-hidden={copy ? true : undefined} sizes="380px" />
              </figure>
            )),
          )}
        </div>
      </div>
    </>
  );
}
