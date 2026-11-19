import Image from "next/image";
import Link from "next/link";
import { ScrollPile } from "@/components/shared/ScrollPile/ScrollPile";
import { SERVICE_GROUPS } from "@/content/services/catalog";
import { Ecosystem } from "../Story/Ecosystem";
import { GroupCard } from "../Story/GroupCard";
import { ServiceStory } from "../Story/ServiceStory";

// 2 The catalog: three groups, the group's number and promise on the left, its services as rows on the right.
// Each group collapses into a card in a sticky dock as it scrolls away, and the three cards land in the diagram
// that follows (ServiceStory). Only the scroll effects are client code; the rows are server-rendered links.
export function ServiceCatalog() {
  return (
    <section className="zsec zpa" aria-label="All services">
      {/* each group's services arrive as one pile and spread into the list on scroll */}
      <ScrollPile list=".qlist" item=".p-row" />
      <ServiceStory
        cards={SERVICE_GROUPS.map((group) => (
          <GroupCard key={group.number} group={group} className="gc" />
        ))}
      >
        <div className="zwrap">
          {SERVICE_GROUPS.map((group) => (
            <div className="p-grp qv23" key={group.number}>
              <div className="qside">
                <span className="qnb">{group.number}</span>
                <h3>{group.name}</h3>
                <p>{group.line}</p>
                <span className="qcn2">{group.services.length} Services</span>
              </div>
              <div className="qlist">
                {group.services.map((service) => (
                  <Link className="p-row" href={service.href} key={service.code}>
                    <span className="qth">
                      <Image src={service.image} alt="" sizes="288px" />
                    </span>
                    <span className="qtx">
                      <span className="qcd">{service.code}</span>
                      <h4>{service.name}</h4>
                      <p>{service.line}</p>
                      <span className="p-chips">
                        {service.chips.map((chip) => (
                          <span className="s-chip" key={chip}>
                            {chip}
                          </span>
                        ))}
                      </span>
                    </span>
                    <span className="qac">
                      <span className="qgo" aria-hidden="true">
                        <svg className="x" aria-hidden="true">
                          <use href="#i-arrow-up-right" />
                        </svg>
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Ecosystem />
        </div>
      </ServiceStory>
    </section>
  );
}
