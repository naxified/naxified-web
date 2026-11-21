import Image, { type StaticImageData } from "next/image";
import clientsA2zEcomm from "@/assets/home/clients/a2z-ecomm.webp";
import clientsAv from "@/assets/home/clients/av.webp";
import clientsCmWholesale from "@/assets/home/clients/cm-wholesale.webp";
import clientsCrest from "@/assets/home/clients/crest.webp";
import clientsDavidsBarbershop from "@/assets/home/clients/davids-barbershop.webp";
import clientsFerranti from "@/assets/home/clients/ferranti.webp";
import clientsFluffyPuppy from "@/assets/home/clients/fluffy-puppy.webp";
import clientsKeturahHamilton from "@/assets/home/clients/keturah-hamilton.webp";
import clientsLaupSocial from "@/assets/home/clients/laup-social.webp";
import clientsLiDanceForce from "@/assets/home/clients/li-dance-force.webp";
import clientsPartyRentals from "@/assets/home/clients/party-rentals.webp";
import clientsRamidara from "@/assets/home/clients/ramidara.webp";
import clientsRecoveryLounge from "@/assets/home/clients/recovery-lounge.webp";

// Each logo at the height the artboard draws it.
const LOGOS: { image: StaticImageData; alt: string; height: number }[] = [
  { image: clientsFluffyPuppy, alt: "Fluffy Puppy Mobile Salon", height: 50 },
  { image: clientsFerranti, alt: "Ferranti Empowerment", height: 36 },
  { image: clientsDavidsBarbershop, alt: "Davids Barbershop", height: 42 },
  { image: clientsLiDanceForce, alt: "Long Island Dance Force", height: 48 },
  { image: clientsRamidara, alt: "Ramidara Healthcare Staffing", height: 32 },
  { image: clientsPartyRentals, alt: "Party Rentals", height: 42 },
  { image: clientsCmWholesale, alt: "CM Wholesale", height: 40 },
  { image: clientsKeturahHamilton, alt: "Keturah Hamilton Foundation", height: 50 },
  { image: clientsA2zEcomm, alt: "A2Z Ecomm Group", height: 24 },
  { image: clientsAv, alt: "AV", height: 26 },
  { image: clientsRecoveryLounge, alt: "The Recovery Lounge", height: 32 },
  { image: clientsLaupSocial, alt: "Laup Social", height: 30 },
  { image: clientsCrest, alt: "Client crest logo", height: 30 },
];

// 3 Client logos: the same running row as the Home hero, three sets over so it stays full on wide screens
// (each loop moves one set). The extra sets are hidden from screen readers.
export function ClientLogos() {
  return (
    <section className="ab-trust" aria-label="Clients">
      <p className="lb">Trusted By Businesses Like These</p>
      <div className="g-marq" role="region" aria-label="Client logos">
        <div className="trk">
          {[0, 1, 2].map((copy) => (
            <div className="set" key={copy} aria-hidden={copy ? true : undefined}>
              {LOGOS.map((logo) => (
                <Image
                  key={logo.alt}
                  src={logo.image}
                  alt={copy ? "" : logo.alt}
                  style={{ height: `${logo.height}px`, width: "auto" }}
                  sizes={`${Math.ceil((logo.image.width / logo.image.height) * logo.height)}px`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
