"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ServiceGroup } from "@/content/about/serviceGroups";

const pad = (n: number) => String(n + 1).padStart(2, "0");

// The three service groups as rows that open one at a time (asked by the client): each row shows its number,
// name and tools; pointing at a row, or pressing it, opens it to show the group's promise, its services and a
// picture of the work. The first row starts open, so the section never looks empty.
export function ServiceRows({ groups }: { groups: ServiceGroup[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="xr">
      {groups.map((group, i) => {
        const isOpen = open === i;
        return (
          <div
            key={group.name}
            className={isOpen ? "xr-r on" : "xr-r"}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setOpen(i);
            }}
          >
            <h3>
              <button type="button" className="xr-h" aria-expanded={isOpen} aria-controls={`xr-p${i}`} onClick={() => setOpen(i)}>
                <span className="no">{pad(i)}</span>
                <span className="nm">{group.name}</span>
                <span className="tl" aria-hidden="true">
                  {group.tools.map((tool) => (
                    <span key={tool.name} title={tool.name}>
                      <Image src={tool.logo} alt="" />
                    </span>
                  ))}
                </span>
                <span className="ar" aria-hidden="true">
                  <svg>
                    <use href="#i-arrow-down" />
                  </svg>
                </span>
              </button>
            </h3>
            <div className="xr-p" id={`xr-p${i}`} role="region" aria-label={group.name} inert={!isOpen}>
              <div className="xr-in">
                <div className="xr-im">
                  <Image src={group.image} alt={group.imageAlt} sizes="(max-width: 1023px) calc(100vw - 48px), 520px" />
                </div>
                <div className="xr-tx">
                  <p className="ld">{group.text}</p>
                  <ul>
                    {group.services.map((service) => (
                      <li key={service.name}>
                        <Link href={service.href}>
                          <b>
                            {service.name}
                            {service.short && <small>{service.short}</small>}
                          </b>
                          <em>{service.text}</em>
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-arrow-up-right" />
                          </svg>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="tn">{group.tools.map((tool) => tool.name).join(" · ")}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
