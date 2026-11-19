// A folder drawn in two greens: closed, or open with its front flap tipped forward (the folder on show).
export function FolderIcon({ open }: { open: boolean }) {
  return (
    <svg className="pj-fi" viewBox="0 0 28 22" aria-hidden="true">
      <path
        className="bk"
        d="M2 4.5A2.5 2.5 0 0 1 4.5 2h6.2c.7 0 1.3.3 1.8.8L14.4 5h9.1A2.5 2.5 0 0 1 26 7.5v11a2.5 2.5 0 0 1-2.5 2.5h-19A2.5 2.5 0 0 1 2 18.5Z"
      />
      {open ? (
        <path className="fr" d="M5.3 9.2c.3-1 1.2-1.7 2.3-1.7h17.6c1.6 0 2.7 1.5 2.3 3l-2 8.3c-.3 1.3-1.4 2.2-2.7 2.2H3.6c-1 0-1.7-.9-1.5-1.9Z" />
      ) : (
        <path className="fr" d="M2 8.5A2.5 2.5 0 0 1 4.5 6h19A2.5 2.5 0 0 1 26 8.5v10a2.5 2.5 0 0 1-2.5 2.5h-19A2.5 2.5 0 0 1 2 18.5Z" />
      )}
    </svg>
  );
}
