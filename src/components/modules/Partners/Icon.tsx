// A sprite icon (#i-<name>, from IconSprite), decorative: the text next to it carries the meaning.
export function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}
