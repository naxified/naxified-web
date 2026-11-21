import { CountUp } from "@/components/shared/CountUp/CountUp";
import { PageHero } from "@/components/shared/PageHero/PageHero";
import { ABOUT_STATS } from "@/content/about/stats";

// 1 Hero: the inner pages' banner with the artboard's copy, without the buttons, the review proof or the
// artboard's reel (asked by the client), and the record in four numbers under the summary, each counting up as
// it comes into view (asked by the client; the artboard had them under "Who we are").
export function AboutHero() {
  return (
    <PageHero
      crumb="About Us"
      title="The Digital Partner Behind"
      accent="Growing Businesses."
      lead="Since 2020, we've helped businesses in six countries look established, get found online and run smarter, with brands, websites and systems built to bring in clients."
      actions={false}
    >
      <dl className="ab-st">
        {ABOUT_STATS.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>
              {/* the real figure for screen readers; the counting digits are decoration */}
              <span className="sr-only">
                {stat.value}
                {stat.plus && "+"}
              </span>
              <CountUp value={stat.value} from={stat.from} />
              {stat.plus && <sup aria-hidden="true">+</sup>}
            </dd>
          </div>
        ))}
      </dl>
    </PageHero>
  );
}
