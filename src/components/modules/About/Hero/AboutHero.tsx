import { PageHero } from "@/components/shared/PageHero/PageHero";

// 1 Hero: the inner pages' banner with the artboard's copy, without the buttons, the review proof or the
// artboard's reel of homepages under it (asked by the client, as on the case study).
export function AboutHero() {
  return (
    <PageHero
      crumb="About Us"
      title="The Digital Partner Behind"
      accent="Growing Businesses."
      lead="Since 2020, we've helped businesses in six countries look established, get found online and run smarter, with brands, websites and systems built to bring in clients."
      actions={false}
    />
  );
}
