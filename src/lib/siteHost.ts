// Which copy of the site answered: the live one (naxified.com), staging or a test run. Staging and the live site share
// one inbox, so mail from anything but the live site carries a mark in its subject and never reads like a real lead.

const LIVE_HOSTS = new Set(["naxified.com", "www.naxified.com"]);
const STAGING_HOST = "naxified.softech.agency";

export function stagingMark(host: string | null): string {
  if (!host) return "";
  const name = host.toLowerCase().replace(/:\d+$/, "");
  if (LIVE_HOSTS.has(name)) return "";
  return name === STAGING_HOST ? "[Staging] " : "[Test] ";
}
