// The attributes of a mark that leads to one of the studio's profiles (the Home banner's badges, the footer's round
// icons). While the profile has no address yet (an empty string in SITE.social) the same mark is drawn as a picture
// with its name: it looks as designed, but it is not a link, so a click never opens the page the visitor is already on.
export function profileLink(href: string) {
  return href ? ({ href, target: "_blank", rel: "noopener" } as const) : ({ role: "img" } as const);
}
