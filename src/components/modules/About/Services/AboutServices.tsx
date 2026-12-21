import Link from "next/link";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { SERVICE_GROUPS } from "@/content/about/serviceGroups";
import { ROUTES } from "@/lib/routes";
import { ServiceRows } from "./ServiceRows";

// 5 What we do: the six services in their three groups, as rows that open one at a time to show each group's
// services and a picture of the work (asked by the client, in place of the canvas's three columns), and a link
// to the work. The rows draw in one after another as they scroll into view (asked by the client).
export function AboutServices() {
  return (
    <section className="ax-sv" id="services">
      <div className="ax-w">
        <div className="ax-hd">
          <div>
            <span className="g-label">
              <i className="g-dia" />
              What We Do
            </span>
            <h2 className="g-h2">
              Six Services,
              <br />
              <span className="it" data-two="">
                From Brand To Growth.
              </span>
            </h2>
          </div>
          <Link prefetch={false} className="btn btn-white" href={ROUTES.services}>
            View All Services
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-arrow-right" />
              </svg>
            </span>
          </Link>
        </div>
        <ServiceRows groups={SERVICE_GROUPS} />
        <p className="ind">
          Recent projects include dental clinics, accounting firms, staffing agencies, pet care brands and a travel company.{" "}
          <Link prefetch={false} href={ROUTES.projects}>
            See Our Work
            <svg className="ico" aria-hidden="true">
              <use href="#i-arrow-right" />
            </svg>
          </Link>
        </p>
      </div>
      <RevealOnView items=".xr, .xr-r > h3, .ind" margin="-10%" />
    </section>
  );
}
