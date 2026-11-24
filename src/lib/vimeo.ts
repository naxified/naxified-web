// A Vimeo video page's address (https://vimeo.com/1150359513, or with a private hash: /1150359513/abc123), as the
// address of its player to show inside the site: playing at once, without Vimeo's title, byline and portrait over
// the picture, and without Vimeo tracking the visitor. Anything else is not a Vimeo video page: null.
export function vimeoPlayerUrl(href: string): string | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || (url.hostname !== "vimeo.com" && url.hostname !== "www.vimeo.com")) return null;
  const match = /^\/(\d+)(?:\/([0-9a-f]+))?\/?$/.exec(url.pathname);
  if (!match) return null;
  const params = new URLSearchParams({ autoplay: "1", title: "0", byline: "0", portrait: "0", dnt: "1" });
  if (match[2]) params.set("h", match[2]);
  return `https://player.vimeo.com/video/${match[1]}?${params.toString()}`;
}
