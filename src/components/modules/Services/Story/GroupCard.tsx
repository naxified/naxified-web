import type { ServiceGroup } from "@/content/services/catalog";

type GroupCardProps = { group: ServiceGroup; className: string };

// A service group as one small card: the shape a group collapses into in the dock and lands as in the diagram.
export function GroupCard({ group, className }: GroupCardProps) {
  return (
    <span className={className}>
      <span className="gc-ic" aria-hidden="true">
        <svg className="ico">
          <use href={`#i-${group.icon}`} />
        </svg>
      </span>
      <span className="gc-tx">
        <span className="gc-no">{group.number}</span>
        <b>{group.name}</b>
        <em>{group.services.length} Services</em>
      </span>
    </span>
  );
}
