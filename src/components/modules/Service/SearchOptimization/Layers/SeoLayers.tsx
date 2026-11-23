import type { CSSProperties } from "react";
import Image from "next/image";
import { SEO_LAYERS, SEO_OUTCOMES } from "@/content/services/seoLayers";
import { LayerStack } from "./LayerStack";

// SEO & AEO, "Three Layers Of Work, One Base For Google And AI.": the work as a stack built from the bottom up, the
// technical base first, holding up the two results at the top (ranking on Google, being named in AI answers). As
// drawn here, and below 1024px, without JavaScript or with reduced motion, the three layers stand complete one on top
// of another, the base at the bottom; on a laptop LayerStack builds the stack with the scroll.
const id = (number: string) => `seo-layer-${number}`;

export function SeoLayers() {
  // drawn from the top down: the last layer laid is the one on top
  const fromTop = SEO_LAYERS.map((layer, index) => ({ layer, index })).reverse();
  return (
    <LayerStack>
      <div className="ly">
        <div className="ly-oc">
          <ul aria-label="What the three layers add up to">
            {SEO_OUTCOMES.map((outcome, index) => (
              <li key={outcome.label} style={{ "--i": index } as CSSProperties}>
                <span className="lo">
                  {outcome.logos.map((tool) => (
                    <Image key={tool.name} src={tool.logo} alt={tool.name} />
                  ))}
                </span>
                <b>{outcome.label}</b>
              </li>
            ))}
          </ul>
          {/* the two results rest on the top of the stack */}
          <svg className="wr" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path className="gh" d="M50 100 C50 52 25 48 25 0" />
            <path className="gh" d="M50 100 C50 52 75 48 75 0" />
            <path className="dr" pathLength={1} d="M50 100 C50 52 25 48 25 0" />
            <path className="dr" pathLength={1} d="M50 100 C50 52 75 48 75 0" />
            <path className="fl" pathLength={1} d="M50 100 C50 52 25 48 25 0" />
            <path className="fl" pathLength={1} d="M50 100 C50 52 75 48 75 0" />
          </svg>
          <i className="nd" aria-hidden="true" />
        </div>
        <div className="ly-tabs" role="group" aria-label="Layers">
          {SEO_LAYERS.map((layer, index) => (
            <button key={layer.number} type="button" data-l={index} aria-pressed={index === 0} aria-controls={id(layer.number)}>
              <span>{layer.number}</span>
              {layer.title}
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
        {/* where each layer goes, before it is laid */}
        <div className="ly-gh" aria-hidden="true">
          {SEO_LAYERS.map((layer, index) => (
            <i key={layer.number} className={`g${index + 1}`} />
          ))}
        </div>
        <div className="ly-ls">
          {fromTop.map(({ layer, index }) => (
            <article key={layer.number} id={id(layer.number)} className={`ly-l l${index + 1}`} data-l={index}>
              <div className="sl">
                <small>
                  Layer {layer.number}
                  {layer.start ? <em>Start Here</em> : null}
                </small>
                <h3>{layer.title}</h3>
                <span className="tl" aria-hidden="true">
                  {layer.tools.map((tool) => (
                    <Image key={tool.name} src={tool.logo} alt="" />
                  ))}
                </span>
              </div>
              <div className="dt">
                <p className="ln">{layer.line}</p>
                <ul className="ck">
                  {layer.items.map((item, k) => (
                    <li key={item.title} style={{ "--i": k } as CSSProperties}>
                      <svg aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      <b>{item.title}</b>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="ch">
                  <div className="wc">
                    <small>What It Changes</small>
                    <b>{layer.changes}</b>
                  </div>
                  <div className="cw">
                    <small>Checked With</small>
                    <ul>
                      {layer.tools.map((tool, k) => (
                        <li key={tool.name} style={{ "--i": k } as CSSProperties}>
                          <Image src={tool.logo} alt="" />
                          {tool.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </LayerStack>
  );
}
