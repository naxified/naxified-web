import type { CSSProperties } from "react";
import Image from "next/image";
import aboutWorld from "@/assets/about/world.svg";
import flagsAe from "@/assets/flags/ae.svg";
import flagsAu from "@/assets/flags/au.svg";
import flagsCa from "@/assets/flags/ca.svg";
import flagsGb from "@/assets/flags/gb.svg";
import flagsIe from "@/assets/flags/ie.svg";
import flagsUs from "@/assets/flags/us.svg";

// 7 International client base: the six countries, and the map with lines from the studio to each. Hovering a
// country lights its pin and its line (CSS only, :has on the section).
export function ClientMap() {
  return (
    <section className="xa-mp ondark" id="clients">
      <div className="ax-w">
        <div className="hd">
          <span className="xa-lb">
            <i className="g-dia" />
            International Client Base
          </span>
          <h2 className="xa-h2">
            Trusted By Clients In
            <br />
            <span className="xa-it">Six Countries.</span>
          </h2>
          <p>From our studio in Bangladesh and our office in Georgia, we work with businesses on four continents and book calls in their business hours.</p>
        </div>
        <div className="bd">
          <ul className="cl" aria-label="Countries where Naxified has clients">
            <li className="c-us">
              <Image src={flagsUs} alt="" />
              <b>United States</b>
              <span>North America</span>
            </li>
            <li className="c-ca">
              <Image src={flagsCa} alt="" />
              <b>Canada</b>
              <span>North America</span>
            </li>
            <li className="c-uk">
              <Image src={flagsGb} alt="" />
              <b>United Kingdom</b>
              <span>Europe</span>
            </li>
            <li className="c-ie">
              <Image src={flagsIe} alt="" />
              <b>Ireland</b>
              <span>Europe</span>
            </li>
            <li className="c-ae">
              <Image src={flagsAe} alt="" />
              <b>United Arab Emirates</b>
              <span>Middle East</span>
            </li>
            <li className="c-au">
              <Image src={flagsAu} alt="" />
              <b>Australia</b>
              <span>Oceania</span>
            </li>
          </ul>
          <div className="xa-map">
            <Image src={aboutWorld} alt="" />
            <svg
              viewBox="0 0 1000 456"
              role="img"
              aria-label="World map with lines from the Naxified studio in Bangladesh to client countries: the United States, Canada, the United Kingdom, Ireland, the United Arab Emirates and Australia."
            >
              <path className="lit l-ae" d="M619.2 212.4h0" />
              <path className="lit l-uk" d="M457.2 104.4h0M460.8 111.6h0M464.4 118.8h0M471.6 118.8h0" />
              <path className="lit l-ie" d="M446.4 111.6h0M442.8 118.8h0M450 118.8h0" />
              <path
                className="lit l-ca"
                d="M176.4 3.6h0M226.8 3.6h0M241.2 3.6h0M248.4 3.6h0M129.6 10.8h0M136.8 10.8h0M151.2 10.8h0M165.6 10.8h0M180 10.8h0M187.2 10.8h0M194.4 10.8h0M154.8 18h0M162 18h0M205.2 18h0M212.4 18h0M219.6 18h0M226.8 18h0M234 18h0M241.2 18h0M129.6 25.2h0M136.8 25.2h0M144 25.2h0M172.8 25.2h0M187.2 25.2h0M194.4 25.2h0M208.8 25.2h0M223.2 25.2h0M230.4 25.2h0M237.6 25.2h0M244.8 25.2h0M252 25.2h0M118.8 32.4h0M126 32.4h0M133.2 32.4h0M140.4 32.4h0M147.6 32.4h0M154.8 32.4h0M162 32.4h0M169.2 32.4h0M190.8 32.4h0M198 32.4h0M205.2 32.4h0M219.6 32.4h0M226.8 32.4h0M234 32.4h0M241.2 32.4h0M248.4 32.4h0M255.6 32.4h0M144 39.6h0M151.2 39.6h0M158.4 39.6h0M165.6 39.6h0M172.8 39.6h0M201.6 39.6h0M208.8 39.6h0M223.2 39.6h0M230.4 39.6h0M237.6 39.6h0M244.8 39.6h0M252 39.6h0M259.2 39.6h0M273.6 39.6h0M75.6 46.8h0M97.2 46.8h0M104.4 46.8h0M111.6 46.8h0M126 46.8h0M133.2 46.8h0M147.6 46.8h0M154.8 46.8h0M162 46.8h0M169.2 46.8h0M176.4 46.8h0M183.6 46.8h0M198 46.8h0M212.4 46.8h0M234 46.8h0M262.8 46.8h0M270 46.8h0M277.2 46.8h0M79.2 68.4h0M86.4 68.4h0M93.6 68.4h0M100.8 68.4h0M108 68.4h0M115.2 68.4h0M122.4 68.4h0M129.6 68.4h0M136.8 68.4h0M144 68.4h0M151.2 68.4h0M158.4 68.4h0M165.6 68.4h0M172.8 68.4h0M180 68.4h0M187.2 68.4h0M194.4 68.4h0M201.6 68.4h0M208.8 68.4h0M216 68.4h0M223.2 68.4h0M230.4 68.4h0M237.6 68.4h0M252 68.4h0M259.2 68.4h0M266.4 68.4h0M273.6 68.4h0M280.8 68.4h0M75.6 75.6h0M82.8 75.6h0M90 75.6h0M97.2 75.6h0M104.4 75.6h0M111.6 75.6h0M118.8 75.6h0M126 75.6h0M133.2 75.6h0M140.4 75.6h0M147.6 75.6h0M154.8 75.6h0M162 75.6h0M169.2 75.6h0M176.4 75.6h0M183.6 75.6h0M190.8 75.6h0M198 75.6h0M205.2 75.6h0M212.4 75.6h0M270 75.6h0M277.2 75.6h0M284.4 75.6h0M79.2 82.8h0M86.4 82.8h0M93.6 82.8h0M100.8 82.8h0M108 82.8h0M115.2 82.8h0M122.4 82.8h0M129.6 82.8h0M136.8 82.8h0M144 82.8h0M151.2 82.8h0M158.4 82.8h0M165.6 82.8h0M172.8 82.8h0M180 82.8h0M187.2 82.8h0M194.4 82.8h0M201.6 82.8h0M259.2 82.8h0M266.4 82.8h0M288 82.8h0M82.8 90h0M90 90h0M97.2 90h0M104.4 90h0M111.6 90h0M118.8 90h0M126 90h0M133.2 90h0M140.4 90h0M147.6 90h0M154.8 90h0M162 90h0M169.2 90h0M176.4 90h0M183.6 90h0M190.8 90h0M198 90h0M255.6 90h0M262.8 90h0M270 90h0M100.8 97.2h0M108 97.2h0M115.2 97.2h0M122.4 97.2h0M129.6 97.2h0M136.8 97.2h0M144 97.2h0M151.2 97.2h0M158.4 97.2h0M165.6 97.2h0M172.8 97.2h0M180 97.2h0M187.2 97.2h0M194.4 97.2h0M201.6 97.2h0M208.8 97.2h0M259.2 97.2h0M266.4 97.2h0M273.6 97.2h0M280.8 97.2h0M288 97.2h0M104.4 104.4h0M111.6 104.4h0M118.8 104.4h0M126 104.4h0M133.2 104.4h0M140.4 104.4h0M147.6 104.4h0M154.8 104.4h0M162 104.4h0M169.2 104.4h0M176.4 104.4h0M183.6 104.4h0M190.8 104.4h0M198 104.4h0M205.2 104.4h0M212.4 104.4h0M219.6 104.4h0M248.4 104.4h0M255.6 104.4h0M262.8 104.4h0M270 104.4h0M277.2 104.4h0M284.4 104.4h0M291.6 104.4h0M108 111.6h0M115.2 111.6h0M122.4 111.6h0M129.6 111.6h0M136.8 111.6h0M144 111.6h0M151.2 111.6h0M158.4 111.6h0M165.6 111.6h0M172.8 111.6h0M180 111.6h0M187.2 111.6h0M194.4 111.6h0M201.6 111.6h0M208.8 111.6h0M216 111.6h0M223.2 111.6h0M230.4 111.6h0M237.6 111.6h0M252 111.6h0M259.2 111.6h0M266.4 111.6h0M273.6 111.6h0M280.8 111.6h0M288 111.6h0M295.2 111.6h0M302.4 111.6h0M111.6 118.8h0M118.8 118.8h0M126 118.8h0M133.2 118.8h0M140.4 118.8h0M147.6 118.8h0M154.8 118.8h0M162 118.8h0M169.2 118.8h0M176.4 118.8h0M183.6 118.8h0M190.8 118.8h0M198 118.8h0M205.2 118.8h0M212.4 118.8h0M219.6 118.8h0M226.8 118.8h0M234 118.8h0M255.6 118.8h0M262.8 118.8h0M270 118.8h0M277.2 118.8h0M284.4 118.8h0M291.6 118.8h0M298.8 118.8h0M306 118.8h0M122.4 126h0M129.6 126h0M136.8 126h0M144 126h0M151.2 126h0M158.4 126h0M165.6 126h0M172.8 126h0M180 126h0M187.2 126h0M194.4 126h0M201.6 126h0M208.8 126h0M216 126h0M223.2 126h0M230.4 126h0M237.6 126h0M244.8 126h0M252 126h0M259.2 126h0M266.4 126h0M273.6 126h0M280.8 126h0M288 126h0M295.2 126h0M302.4 126h0M309.6 126h0M212.4 133.2h0M219.6 133.2h0M226.8 133.2h0M234 133.2h0M241.2 133.2h0M248.4 133.2h0M255.6 133.2h0M262.8 133.2h0M270 133.2h0M284.4 133.2h0M306 133.2h0M313.2 133.2h0M237.6 140.4h0M244.8 140.4h0M252 140.4h0M259.2 140.4h0M266.4 140.4h0M273.6 140.4h0M280.8 140.4h0M288 140.4h0M241.2 147.6h0M248.4 147.6h0M255.6 147.6h0M291.6 147.6h0M244.8 154.8h0"
              />
              <path
                className="lit l-us"
                d="M28.8 39.6h0M36 39.6h0M43.2 39.6h0M18 46.8h0M25.2 46.8h0M32.4 46.8h0M39.6 46.8h0M46.8 46.8h0M54 46.8h0M61.2 46.8h0M68.4 46.8h0M14.4 54h0M21.6 54h0M28.8 54h0M36 54h0M43.2 54h0M50.4 54h0M57.6 54h0M64.8 54h0M72 54h0M10.8 61.2h0M25.2 61.2h0M32.4 61.2h0M39.6 61.2h0M46.8 61.2h0M54 61.2h0M61.2 61.2h0M68.4 61.2h0M7.2 68.4h0M14.4 68.4h0M21.6 68.4h0M28.8 68.4h0M36 68.4h0M43.2 68.4h0M50.4 68.4h0M57.6 68.4h0M64.8 68.4h0M72 68.4h0M10.8 75.6h0M18 75.6h0M25.2 75.6h0M32.4 75.6h0M39.6 75.6h0M46.8 75.6h0M54 75.6h0M61.2 75.6h0M68.4 75.6h0M7.2 82.8h0M14.4 82.8h0M21.6 82.8h0M28.8 82.8h0M36 82.8h0M43.2 82.8h0M50.4 82.8h0M57.6 82.8h0M64.8 82.8h0M72 82.8h0M18 90h0M25.2 90h0M32.4 90h0M39.6 90h0M46.8 90h0M75.6 90h0M36 97.2h0M93.6 97.2h0M25.2 104.4h0M97.2 104.4h0M126 133.2h0M133.2 133.2h0M140.4 133.2h0M147.6 133.2h0M154.8 133.2h0M162 133.2h0M169.2 133.2h0M176.4 133.2h0M183.6 133.2h0M190.8 133.2h0M198 133.2h0M205.2 133.2h0M129.6 140.4h0M136.8 140.4h0M144 140.4h0M151.2 140.4h0M158.4 140.4h0M165.6 140.4h0M172.8 140.4h0M180 140.4h0M187.2 140.4h0M194.4 140.4h0M201.6 140.4h0M208.8 140.4h0M216 140.4h0M223.2 140.4h0M230.4 140.4h0M126 147.6h0M133.2 147.6h0M140.4 147.6h0M147.6 147.6h0M154.8 147.6h0M162 147.6h0M169.2 147.6h0M176.4 147.6h0M183.6 147.6h0M190.8 147.6h0M198 147.6h0M205.2 147.6h0M212.4 147.6h0M219.6 147.6h0M226.8 147.6h0M234 147.6h0M262.8 147.6h0M270 147.6h0M277.2 147.6h0M122.4 154.8h0M129.6 154.8h0M136.8 154.8h0M144 154.8h0M151.2 154.8h0M158.4 154.8h0M165.6 154.8h0M172.8 154.8h0M180 154.8h0M187.2 154.8h0M194.4 154.8h0M201.6 154.8h0M208.8 154.8h0M216 154.8h0M223.2 154.8h0M230.4 154.8h0M237.6 154.8h0M252 154.8h0M259.2 154.8h0M266.4 154.8h0M126 162h0M133.2 162h0M140.4 162h0M147.6 162h0M154.8 162h0M162 162h0M169.2 162h0M176.4 162h0M183.6 162h0M190.8 162h0M198 162h0M205.2 162h0M212.4 162h0M219.6 162h0M226.8 162h0M234 162h0M241.2 162h0M248.4 162h0M255.6 162h0M129.6 169.2h0M136.8 169.2h0M144 169.2h0M151.2 169.2h0M158.4 169.2h0M165.6 169.2h0M172.8 169.2h0M180 169.2h0M187.2 169.2h0M194.4 169.2h0M201.6 169.2h0M208.8 169.2h0M216 169.2h0M223.2 169.2h0M230.4 169.2h0M237.6 169.2h0M244.8 169.2h0M252 169.2h0M133.2 176.4h0M140.4 176.4h0M147.6 176.4h0M154.8 176.4h0M162 176.4h0M169.2 176.4h0M176.4 176.4h0M183.6 176.4h0M190.8 176.4h0M198 176.4h0M205.2 176.4h0M212.4 176.4h0M219.6 176.4h0M226.8 176.4h0M234 176.4h0M241.2 176.4h0M248.4 176.4h0M255.6 176.4h0M144 183.6h0M151.2 183.6h0M158.4 183.6h0M165.6 183.6h0M172.8 183.6h0M180 183.6h0M187.2 183.6h0M194.4 183.6h0M201.6 183.6h0M208.8 183.6h0M216 183.6h0M223.2 183.6h0M230.4 183.6h0M237.6 183.6h0M244.8 183.6h0M176.4 190.8h0M183.6 190.8h0M190.8 190.8h0M198 190.8h0M205.2 190.8h0M212.4 190.8h0M219.6 190.8h0M226.8 190.8h0M234 190.8h0M241.2 190.8h0M194.4 198h0M201.6 198h0M241.2 205.2h0"
              />
              <path
                className="lit l-au"
                d="M835.2 313.2h0M824.4 320.4h0M831.6 320.4h0M838.8 320.4h0M846 320.4h0M867.6 320.4h0M820.8 327.6h0M828 327.6h0M835.2 327.6h0M842.4 327.6h0M849.6 327.6h0M864 327.6h0M871.2 327.6h0M810 334.8h0M817.2 334.8h0M824.4 334.8h0M831.6 334.8h0M838.8 334.8h0M846 334.8h0M853.2 334.8h0M860.4 334.8h0M867.6 334.8h0M874.8 334.8h0M792 342h0M799.2 342h0M806.4 342h0M813.6 342h0M820.8 342h0M828 342h0M835.2 342h0M842.4 342h0M849.6 342h0M856.8 342h0M864 342h0M871.2 342h0M878.4 342h0M885.6 342h0M788.4 349.2h0M795.6 349.2h0M802.8 349.2h0M810 349.2h0M817.2 349.2h0M824.4 349.2h0M831.6 349.2h0M838.8 349.2h0M846 349.2h0M853.2 349.2h0M860.4 349.2h0M867.6 349.2h0M874.8 349.2h0M882 349.2h0M889.2 349.2h0M792 356.4h0M799.2 356.4h0M806.4 356.4h0M813.6 356.4h0M820.8 356.4h0M828 356.4h0M835.2 356.4h0M842.4 356.4h0M849.6 356.4h0M856.8 356.4h0M864 356.4h0M871.2 356.4h0M878.4 356.4h0M885.6 356.4h0M892.8 356.4h0M795.6 363.6h0M802.8 363.6h0M810 363.6h0M817.2 363.6h0M824.4 363.6h0M831.6 363.6h0M838.8 363.6h0M846 363.6h0M853.2 363.6h0M860.4 363.6h0M867.6 363.6h0M874.8 363.6h0M882 363.6h0M889.2 363.6h0M896.4 363.6h0M792 370.8h0M799.2 370.8h0M806.4 370.8h0M813.6 370.8h0M820.8 370.8h0M828 370.8h0M835.2 370.8h0M842.4 370.8h0M849.6 370.8h0M856.8 370.8h0M864 370.8h0M871.2 370.8h0M878.4 370.8h0M885.6 370.8h0M892.8 370.8h0M795.6 378h0M802.8 378h0M810 378h0M846 378h0M860.4 378h0M867.6 378h0M874.8 378h0M882 378h0M889.2 378h0M864 385.2h0M871.2 385.2h0M878.4 385.2h0M885.6 385.2h0M867.6 392.4h0M874.8 392.4h0M882 406.8h0"
              />
              <path className="home" d="M716.4 205.2h0M720 212.4h0" />
              <path className="arc a-ae" pathLength="1" d="M721.6 213.4Q671.4 188.6 621.2 211.9" style={{ animationDelay: "0.50s" }} />
              <circle className="run" r="2.8" opacity="0">
                <animateMotion dur="3.6s" begin="2.00s" repeatCount="indefinite" path="M721.6 213.4Q671.4 188.6 621.2 211.9" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.82;1" dur="3.6s" begin="2.00s" repeatCount="indefinite" />
              </circle>
              <path className="arc a-uk" pathLength="1" d="M721.6 213.4Q593.2 83.9 464.8 118.6" style={{ animationDelay: "1.05s" }} />
              <circle className="run" r="2.8" opacity="0">
                <animateMotion dur="3.6s" begin="2.55s" repeatCount="indefinite" path="M721.6 213.4Q593.2 83.9 464.8 118.6" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.82;1" dur="3.6s" begin="2.55s" repeatCount="indefinite" />
              </circle>
              <path className="arc a-ie" pathLength="1" d="M721.6 213.4Q584.1 77.4 446.6 116.3" style={{ animationDelay: "1.60s" }} />
              <circle className="run" r="2.8" opacity="0">
                <animateMotion dur="3.6s" begin="3.10s" repeatCount="indefinite" path="M721.6 213.4Q584.1 77.4 446.6 116.3" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.82;1" dur="3.6s" begin="3.10s" repeatCount="indefinite" />
              </circle>
              <path className="arc a-ca" pathLength="1" d="M721.6 213.4Q450.2 -85.2 178.8 103.6" style={{ animationDelay: "2.15s" }} />
              <circle className="run" r="2.8" opacity="0">
                <animateMotion dur="3.6s" begin="3.65s" repeatCount="indefinite" path="M721.6 213.4Q450.2 -85.2 178.8 103.6" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.82;1" dur="3.6s" begin="3.65s" repeatCount="indefinite" />
              </circle>
              <path className="arc a-us" pathLength="1" d="M721.6 213.4Q459.3 0.8 196.9 167.4" style={{ animationDelay: "2.70s" }} />
              <circle className="run" r="2.8" opacity="0">
                <animateMotion dur="3.6s" begin="4.20s" repeatCount="indefinite" path="M721.6 213.4Q459.3 0.8 196.9 167.4" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.82;1" dur="3.6s" begin="4.20s" repeatCount="indefinite" />
              </circle>
              <path className="arc a-au" pathLength="1" d="M721.6 213.4Q783.3 339.6 845 353.7" style={{ animationDelay: "3.25s" }} />
              <circle className="run" r="2.8" opacity="0">
                <animateMotion dur="3.6s" begin="4.75s" repeatCount="indefinite" path="M721.6 213.4Q783.3 339.6 845 353.7" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.82;1" dur="3.6s" begin="4.75s" repeatCount="indefinite" />
              </circle>
            </svg>
            <span className="xa-pn p-ae" style={{ left: "62.12%", top: "46.47%", "--d": "1.65s" } as CSSProperties}>
              <i className="gl" />
              <svg viewBox="0 0 24 30" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.2 0 11.6 0 19.9 12 30 12 30s12-10.1 12-18.4C24 5.2 18.63 0 12 0z" />
                <circle cx="12" cy="11.6" r="4.3" />
              </svg>
            </span>
            <span className="xa-pn p-uk" style={{ left: "46.48%", top: "26.01%", "--d": "2.20s" } as CSSProperties}>
              <i className="gl" />
              <svg viewBox="0 0 24 30" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.2 0 11.6 0 19.9 12 30 12 30s12-10.1 12-18.4C24 5.2 18.63 0 12 0z" />
                <circle cx="12" cy="11.6" r="4.3" />
              </svg>
            </span>
            <span className="xa-pn p-ie" style={{ left: "44.66%", top: "25.50%", "--d": "2.75s" } as CSSProperties}>
              <i className="gl" />
              <svg viewBox="0 0 24 30" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.2 0 11.6 0 19.9 12 30 12 30s12-10.1 12-18.4C24 5.2 18.63 0 12 0z" />
                <circle cx="12" cy="11.6" r="4.3" />
              </svg>
            </span>
            <span className="xa-pn p-ca" style={{ left: "17.88%", top: "22.72%", "--d": "3.30s" } as CSSProperties}>
              <i className="gl" />
              <svg viewBox="0 0 24 30" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.2 0 11.6 0 19.9 12 30 12 30s12-10.1 12-18.4C24 5.2 18.63 0 12 0z" />
                <circle cx="12" cy="11.6" r="4.3" />
              </svg>
            </span>
            <span className="xa-pn p-us" style={{ left: "19.69%", top: "36.71%", "--d": "3.85s" } as CSSProperties}>
              <i className="gl" />
              <svg viewBox="0 0 24 30" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.2 0 11.6 0 19.9 12 30 12 30s12-10.1 12-18.4C24 5.2 18.63 0 12 0z" />
                <circle cx="12" cy="11.6" r="4.3" />
              </svg>
            </span>
            <span className="xa-pn p-au" style={{ left: "84.50%", top: "77.57%", "--d": "4.40s" } as CSSProperties}>
              <i className="gl" />
              <svg viewBox="0 0 24 30" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.2 0 11.6 0 19.9 12 30 12 30s12-10.1 12-18.4C24 5.2 18.63 0 12 0z" />
                <circle cx="12" cy="11.6" r="4.3" />
              </svg>
            </span>{" "}
            <span className="xa-pn hm" style={{ left: "72.16%", top: "46.80%", "--d": ".1s" } as CSSProperties}>
              <i className="gl" />
              <svg viewBox="0 0 24 30" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.2 0 11.6 0 19.9 12 30 12 30s12-10.1 12-18.4C24 5.2 18.63 0 12 0z" />
                <circle cx="12" cy="11.6" r="4.3" />
              </svg>
              <span className="hl">Naxified Studio</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
