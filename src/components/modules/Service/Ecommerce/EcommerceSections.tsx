import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { AutoStory } from "@/components/shared/AutoStory/AutoStory";
import { ScrollPile } from "@/components/shared/ScrollPile/ScrollPile";
import { HeroLight } from "@/components/shared/PageHero/HeroLight";
import { SITE } from "@/content/site";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import reviewersDwaynedwilliams from "@/assets/home/reviewers/dwaynedwilliams.webp";
import reviewersKorstone from "@/assets/home/reviewers/korstone.webp";
import svcKdCards from "@/assets/services/pages/kd-cards.webp";
import svcSvcAutoB from "@/assets/services/pages/svc-auto-b.webp";
import svcSvcSeoB from "@/assets/services/pages/svc-seo-b.webp";
import toolsGanalytics from "@/assets/tools/ganalytics.svg";
import toolsNextjs from "@/assets/tools/nextjs.svg";
import toolsShopify from "@/assets/tools/shopify.svg";
import toolsWooMark from "@/assets/tools/woo-mark.svg";

// The "Ecommerce" service page's sections, from its artboard on the design canvas (converted from the design's
// markup; the toggles carry data-t* attributes that ServiceToggles drives).
export function EcommerceSections() {
  return (
    <>
      <div>
        <section className="n-sh n-shx" aria-labelledby="h1">
          <HeroLight />
          <div className="n-w">
            <nav className="n-crumb" aria-label="Breadcrumb">
              <Link href={ROUTES.home}>Home</Link>
              <i aria-hidden="true" />
              <Link href={ROUTES.services}>Services</Link>
              <i aria-hidden="true" />
              <b aria-current="page">E-commerce</b>
            </nav>
            <span className="s-tag">
              <i />
              Shopify, WooCommerce &amp; Custom Stores
            </span>
            <h1 className="n-h1" id="h1">
              E-commerce Website
              <br />
              <span className="n-mu">Development.</span>
            </h1>
            <div className="rw">
              <p className="n-lead">
                We design and build online stores that are easy to shop and easy to run. A new store, a redesign or a move to a better platform, with checkout
                tested before launch.
              </p>
              <div className="rt">
                <div className="n-acts">
                  <Link className="btn btn-forest" href={ROUTES.contact}>
                    Start A Project
                    <span className="ic">
                      <svg aria-hidden="true">
                        <use href="#i-arrow-up-right" />
                      </svg>
                    </span>
                  </Link>
                  <a className="btn btn-white" href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer">
                    Book A Free Call
                    <span className="ic">
                      <svg aria-hidden="true">
                        <use href="#i-calendar-check" />
                      </svg>
                    </span>
                  </a>
                </div>
                <div className="n-trust">
                  <span className="n-avs" aria-hidden="true">
                    <Image src={avatarsA1} sizes="48px" alt="" />
                    <Image src={avatarsA4} sizes="48px" alt="" />
                    <Image src={avatarsA5} sizes="48px" alt="" />
                    <Image src={avatarsA2} sizes="48px" alt="" />
                  </span>
                  <span>
                    <span className="n-stars" role="img" aria-label="Five stars">
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                    </span>
                    <br />
                    <b>130+ five-star reviews</b> from clients in 6 countries
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec wh e5" aria-label="Project types">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Project Types
                </span>
                <h2 className="n-h2">
                  New Store, Redesign
                  <br />
                  <span className="n-mu">Or Store Move.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Your first store, a store that needs more orders, or a move to a better platform. Every project ends with checkout tested and every product in
                  place.
                </p>
              </div>
            </div>
            <div className="e5-rc">
              <article className="rc n-r" style={{ "--d": "0" } as CSSProperties}>
                <div className="tp">
                  <span className="no">No. 01</span>
                  <span className="ty">
                    <svg className="" aria-hidden="true">
                      <use href="#i-cart" />
                    </svg>
                    New Store
                  </span>
                </div>
                <h3>From First Product To First Order.</h3>
                <p className="ds">For new brands and new product lines.</p>
                <small className="lb">Right For You If</small>
                <ul className="ft">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    You are opening your first online store.
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    You sell in person or on marketplaces today.
                  </li>
                </ul>
                <small className="lb">What We Set Up</small>
                <ul className="ln">
                  <li>
                    <span>Store Design</span>
                    <i aria-hidden="true" />
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </li>
                  <li>
                    <span>Catalog Setup</span>
                    <i aria-hidden="true" />
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </li>
                  <li>
                    <span>Payments And Checkout</span>
                    <i aria-hidden="true" />
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </li>
                  <li>
                    <span>Shipping And Taxes</span>
                    <i aria-hidden="true" />
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </li>
                </ul>
                <div className="st">
                  <small>We Start With</small>
                  <b>A store plan: platform, catalog, payments and shipping, with one fixed price.</b>
                </div>
              </article>
              <article className="rc n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="tp">
                  <span className="no">No. 02</span>
                  <span className="ty">
                    <svg className="" aria-hidden="true">
                      <use href="#i-scan-search" />
                    </svg>
                    Store Redesign
                  </span>
                </div>
                <h3>Same Products, A Better Store.</h3>
                <p className="ds">For stores that get visitors but not enough orders.</p>
                <small className="lb">Right For You If</small>
                <ul className="ft">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Shoppers browse but leave without buying.
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Shoppers add to cart, then leave at checkout.
                  </li>
                </ul>
                <small className="lb">What We Set Up</small>
                <ul className="ln">
                  <li>
                    <span>Product And Collection Pages</span>
                    <i aria-hidden="true" />
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </li>
                  <li>
                    <span>Search And Filters</span>
                    <i aria-hidden="true" />
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </li>
                  <li>
                    <span>A Faster Checkout</span>
                    <i aria-hidden="true" />
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </li>
                  <li>
                    <span>Cart Recovery</span>
                    <i aria-hidden="true" />
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </li>
                </ul>
                <div className="st">
                  <small>We Start With</small>
                  <b>A walkthrough of your store, from first visit to checkout, to find where shoppers drop off.</b>
                </div>
              </article>
              <article className="rc n-r" style={{ "--d": "2" } as CSSProperties}>
                <div className="tp">
                  <span className="no">No. 03</span>
                  <span className="ty">
                    <svg className="" aria-hidden="true">
                      <use href="#i-repeat" />
                    </svg>
                    Store Move
                  </span>
                </div>
                <h3>A Better Platform, Everything Moved.</h3>
                <p className="ds">For stores that outgrew their platform.</p>
                <small className="lb">Right For You If</small>
                <ul className="ft">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Your store is slow or hard to manage.
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    You have Google rankings you want to keep.
                  </li>
                </ul>
                <small className="lb">What We Set Up</small>
                <ul className="ln">
                  <li>
                    <span>Products And Variants</span>
                    <i aria-hidden="true" />
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </li>
                  <li>
                    <span>Customers And Order History</span>
                    <i aria-hidden="true" />
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </li>
                  <li>
                    <span>A Redirect For Every Old URL</span>
                    <i aria-hidden="true" />
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </li>
                  <li>
                    <span>SEO Titles And Descriptions</span>
                    <i aria-hidden="true" />
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </li>
                </ul>
                <p className="nt">Order history moves where the platform allows.</p>
                <div className="st">
                  <small>We Start With</small>
                  <b>A store audit: every product, page and URL mapped before anything moves.</b>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="n-sec mi e5" aria-label="Platforms">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Platforms
                </span>
                <h2 className="n-h2">
                  Shopify, WooCommerce
                  <br />
                  <span className="n-mu">Or A Custom Build.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  We are not tied to one platform. We recommend one after the first call, based on what you sell and how your team works.
                </p>
              </div>
            </div>
            <RevealOnView items=".e5-pt" margin="-15%" />
            <div className="e5-pt">
              <span className="hl" aria-hidden="true" />
              <div className="rw hd">
                <span className="k">Compare</span>
                <div className="pf a">
                  <span className="lo">
                    <Image src={toolsShopify} alt="" />
                  </span>
                  <b>Shopify</b>
                  <em>Most stores</em>
                </div>
                <div className="pf">
                  <span className="lo">
                    <Image src={toolsWooMark} alt="" />
                  </span>
                  <b>WooCommerce</b>
                  <em>Content-led brands</em>
                </div>
                <div className="pf">
                  <span className="lo">
                    <Image src={toolsNextjs} alt="" />
                  </span>
                  <b>Custom Build</b>
                  <em>Complex rules</em>
                </div>
              </div>
              <div className="rw">
                <span className="k">
                  <svg className="" aria-hidden="true">
                    <use href="#i-users" />
                  </svg>
                  Best For
                </span>
                <p data-p="Shopify: " className="a">
                  Most stores, from the first product to a large catalog.
                </p>
                <p data-p="WooCommerce: ">Brands that publish a lot of content next to their products.</p>
                <p data-p="Custom Build: ">Complex catalogs, trade pricing or custom rules.</p>
              </div>
              <div className="rw">
                <span className="k">
                  <svg className="" aria-hidden="true">
                    <use href="#i-layout-template" />
                  </svg>
                  You Manage
                </span>
                <p data-p="Shopify: " className="a">
                  Products, orders and discounts in the Shopify admin.
                </p>
                <p data-p="WooCommerce: ">Products, orders and pages in one WordPress dashboard.</p>
                <p data-p="Custom Build: ">Products and content in a simple admin built for you.</p>
              </div>
              <div className="rw">
                <span className="k">
                  <svg className="" aria-hidden="true">
                    <use href="#i-shield-check" />
                  </svg>
                  Checkout
                </span>
                <p data-p="Shopify: " className="a">
                  Shopify checkout, with security and updates handled by Shopify.
                </p>
                <p data-p="WooCommerce: ">WooCommerce checkout with the payment provider you choose.</p>
                <p data-p="Custom Build: ">A checkout built around your rules.</p>
              </div>
              <div className="rw">
                <span className="k">
                  <svg className="" aria-hidden="true">
                    <use href="#i-globe" />
                  </svg>
                  Hosting
                </span>
                <p data-p="Shopify: " className="a">
                  Included with your Shopify plan.
                </p>
                <p data-p="WooCommerce: ">Your own hosting, set up by us in your name.</p>
                <p data-p="Custom Build: ">Hosting set up by us, on accounts in your name.</p>
              </div>
              <div className="kt">
                <small>Set Up On Every Platform</small>
                <ul>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-shield-check" />
                    </svg>
                    Card Payments
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-smartphone" />
                    </svg>
                    Digital Wallets
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-navigation" />
                    </svg>
                    Shipping Rates
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-file-text" />
                    </svg>
                    Tax Rules
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-mail" />
                    </svg>
                    Order Emails
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-repeat" />
                    </svg>
                    Cart Recovery
                  </li>
                  <li>
                    <Image src={toolsGanalytics} alt="" />
                    Sales Tracking
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec wh e5" aria-label="Apps and integrations">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Apps And Integrations
                </span>
                <h2 className="n-h2">
                  One Order Placed,
                  <br />
                  <span className="n-mu" data-two>
                    Every App Updated.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Your store works with the apps you already use, so orders, stock and customers stay in sync and nobody copies anything by hand.
                </p>
              </div>
            </div>
            <AutoStory className="e5-sy" steps={6} stepMs={1500} holdStart={500} holdEnd={3500}>
              <article className="or">
                <span className="ti" aria-hidden="true">
                  <svg className="" aria-hidden="true">
                    <use href="#i-cart" />
                  </svg>
                </span>
                <small>Starts With</small>
                <h3>A Shopper Pays.</h3>
                <p>An order comes in on your store. Every step after it runs on its own.</p>
                <span className="tk" aria-hidden="true">
                  <span className="tn">
                    <small>Order #1042</small>
                    <b>$42.00</b>
                  </span>
                  <span className="pd">
                    <svg viewBox="0 0 24 24">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                    Paid
                  </span>
                </span>
                <span className="pg" aria-hidden="true">
                  <span className="pl">
                    <small>Apps updated</small>
                    <b>
                      {[0, 1, 2, 3, 4, 5].map((n) => (
                        <i key={n} className={`c c${n}`}>
                          {n}
                        </i>
                      ))}
                      <span className="of">of 5</span>
                    </b>
                  </span>
                  <span className="bar">
                    <i />
                  </span>
                </span>
                <p className="ck">
                  <svg className="" aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Each connection checked with a test order.
                </p>
              </article>
              <article className="cd" style={{ "--k": 1 } as CSSProperties}>
                <div className="tp">
                  <span className="ti" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-database" />
                    </svg>
                  </span>
                  <span className="st" aria-hidden="true">
                    <span className="w">Waiting</span>
                    <span className="s">
                      <i />
                      Syncing
                    </span>
                    <span className="d">
                      <svg viewBox="0 0 24 24">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                      Synced
                    </span>
                  </span>
                  <em>01</em>
                </div>
                <h3>Stock Updates</h3>
                <p>Stock counts update on your store and on every channel you connect.</p>
                <div className="ww">
                  <small>Works With</small>
                  <b>Amazon, eBay, Etsy</b>
                </div>
              </article>
              <article className="cd" style={{ "--k": 2 } as CSSProperties}>
                <div className="tp">
                  <span className="ti" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-navigation" />
                    </svg>
                  </span>
                  <span className="st" aria-hidden="true">
                    <span className="w">Waiting</span>
                    <span className="s">
                      <i />
                      Syncing
                    </span>
                    <span className="d">
                      <svg viewBox="0 0 24 24">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                      Synced
                    </span>
                  </span>
                  <em>02</em>
                </div>
                <h3>Label Ready</h3>
                <p>The order lands in your shipping app with the address filled in.</p>
                <div className="ww">
                  <small>Works With</small>
                  <b>ShipStation, Shippo</b>
                </div>
              </article>
              <article className="cd" style={{ "--k": 3 } as CSSProperties}>
                <div className="tp">
                  <span className="ti" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-file-text" />
                    </svg>
                  </span>
                  <span className="st" aria-hidden="true">
                    <span className="w">Waiting</span>
                    <span className="s">
                      <i />
                      Syncing
                    </span>
                    <span className="d">
                      <svg viewBox="0 0 24 24">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                      Synced
                    </span>
                  </span>
                  <em>03</em>
                </div>
                <h3>Sale Recorded</h3>
                <p>The sale, tax and fees are sent to your accounting software.</p>
                <div className="ww">
                  <small>Works With</small>
                  <b>QuickBooks, Xero</b>
                </div>
              </article>
              <article className="cd" style={{ "--k": 4 } as CSSProperties}>
                <div className="tp">
                  <span className="ti" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-mail" />
                    </svg>
                  </span>
                  <span className="st" aria-hidden="true">
                    <span className="w">Waiting</span>
                    <span className="s">
                      <i />
                      Syncing
                    </span>
                    <span className="d">
                      <svg viewBox="0 0 24 24">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                      Synced
                    </span>
                  </span>
                  <em>04</em>
                </div>
                <h3>Customer Added</h3>
                <p>Buyers who opt in join your email list, tagged by what they bought.</p>
                <div className="ww">
                  <small>Works With</small>
                  <b>Klaviyo, Mailchimp</b>
                </div>
              </article>
              <article className="cd" style={{ "--k": 5 } as CSSProperties}>
                <div className="tp">
                  <span className="ti" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-star" />
                    </svg>
                  </span>
                  <span className="st" aria-hidden="true">
                    <span className="w">Waiting</span>
                    <span className="s">
                      <i />
                      Syncing
                    </span>
                    <span className="d">
                      <svg viewBox="0 0 24 24">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                      Synced
                    </span>
                  </span>
                  <em>05</em>
                </div>
                <h3>Review Requested</h3>
                <p>A review request goes out once the order is delivered.</p>
                <div className="ww">
                  <small>Works With</small>
                  <b>Judge.me, Yotpo</b>
                </div>
              </article>
            </AutoStory>
            <p className="e5-syn">These are examples. Tell us the apps you use, and we plan each connection before the build starts.</p>
          </div>
        </section>
        <section className="n-sec mi e5" aria-label="How it works">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  How It Works
                </span>
                <h2 className="n-h2">
                  Four Steps
                  <br />
                  <span className="n-mu">To Your First Order.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">You follow the build on a staging store the whole way and sign off each stage before we move on.</p>
              </div>
            </div>
            <div className="e5-hw">
              <ol className="tk n-r">
                <li className="">
                  <span className="nd" aria-hidden="true">
                    01
                  </span>
                  <div className="bx">
                    <small className="sn">Step 01</small>
                    <h3>Plan</h3>
                    <p>Catalog, platform and payments agreed, with one fixed price.</p>
                    <div className="pt">
                      <span>Catalog Setup</span>
                    </div>
                    <div className="gt">
                      <svg className="" aria-hidden="true">
                        <use href="#i-badge-check" />
                      </svg>
                      <small>You Approve</small>
                      <b>Platform And Price</b>
                    </div>
                  </div>
                </li>
                <li className="">
                  <span className="nd" aria-hidden="true">
                    02
                  </span>
                  <div className="bx">
                    <small className="sn">Step 02</small>
                    <h3>Design</h3>
                    <p>Home, collection, product and cart pages designed around your products.</p>
                    <div className="pt">
                      <span>Store Design</span>
                      <span>Search And Filters</span>
                    </div>
                    <div className="gt">
                      <svg className="" aria-hidden="true">
                        <use href="#i-badge-check" />
                      </svg>
                      <small>You Approve</small>
                      <b>Every Store Page</b>
                    </div>
                  </div>
                </li>
                <li className="">
                  <span className="nd" aria-hidden="true">
                    03
                  </span>
                  <div className="bx">
                    <small className="sn">Step 03</small>
                    <h3>Build</h3>
                    <p>Products, checkout and shipping set up on a staging store you can follow.</p>
                    <div className="pt">
                      <span>Payments And Checkout</span>
                      <span>Shipping And Taxes</span>
                      <span>Cart Recovery</span>
                    </div>
                    <div className="gt">
                      <svg className="" aria-hidden="true">
                        <use href="#i-badge-check" />
                      </svg>
                      <small>You Review</small>
                      <b>Test Orders On Staging</b>
                    </div>
                  </div>
                </li>
                <li className="ls">
                  <span className="nd" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </span>
                  <div className="bx">
                    <small className="sn">Step 04</small>
                    <h3>Launch</h3>
                    <p>The store goes live after the final test orders, then we train your team.</p>
                    <div className="pt">
                      <span>Analytics</span>
                      <span>Training</span>
                    </div>
                    <div className="gt">
                      <svg className="" aria-hidden="true">
                        <use href="#i-badge-check" />
                      </svg>
                      <small>You Receive</small>
                      <b>Your Store And Accounts</b>
                    </div>
                  </div>
                </li>
              </ol>
              <aside className="to n-r" style={{ "--d": "1" } as CSSProperties}>
                <small className="lb">Before Launch</small>
                <h3>Test Orders, Start To Finish.</h3>
                <p>We place test orders on the staging store and check every step your customer goes through.</p>
                <ol>
                  <li>
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-cart" />
                      </svg>
                    </span>
                    <small className="sn">01</small>
                    <b>Add To Cart</b>
                    <em>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Checked
                    </em>
                  </li>
                  <li>
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-navigation" />
                      </svg>
                    </span>
                    <small className="sn">02</small>
                    <b>Shipping Rate</b>
                    <em>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Checked
                    </em>
                  </li>
                  <li>
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-file-text" />
                      </svg>
                    </span>
                    <small className="sn">03</small>
                    <b>Tax At Checkout</b>
                    <em>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Checked
                    </em>
                  </li>
                  <li>
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-shield-check" />
                      </svg>
                    </span>
                    <small className="sn">04</small>
                    <b>Card Or Wallet Payment</b>
                    <em>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Checked
                    </em>
                  </li>
                  <li>
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-mail" />
                      </svg>
                    </span>
                    <small className="sn">05</small>
                    <b>Order Confirmation Email</b>
                    <em>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Checked
                    </em>
                  </li>
                  <li>
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-chart-no-axes-column-increasing" />
                      </svg>
                    </span>
                    <small className="sn">06</small>
                    <b>Sale Tracked In Analytics</b>
                    <em>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Checked
                    </em>
                  </li>
                </ol>
                <small className="lv">If A Shopper Leaves</small>
                <ul>
                  <li>
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-repeat" />
                      </svg>
                    </span>
                    <b>Cart Recovery Email</b>
                    <em>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Checked
                    </em>
                  </li>
                </ul>
                <p className="ft">
                  <svg className="" aria-hidden="true">
                    <use href="#i-rocket" />
                  </svg>
                  The store goes live only when every test order goes through.
                </p>
              </aside>
            </div>
          </div>
        </section>
        <section className="n-sec wh" aria-label="Client reviews">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Client Reviews
                </span>
                <h2 className="n-h2">
                  What Clients Say
                  <br />
                  <span className="n-mu">After Launch.</span>
                </h2>
              </div>
            </div>
            <div className="n-rv">
              <Link className="n-c gl rate n-r" href={ROUTES.reviews}>
                <div className="n-top">
                  <span className="n-k">Client Reviews</span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </div>
                <div className="n-end">
                  <span className="n-num">
                    130<sup>+</sup>
                  </span>
                  <p>Five-star reviews from clients in 6 countries since 2020.</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "18px" }}>
                    <span className="n-avs" aria-hidden="true">
                      <Image src={avatarsA1} sizes="48px" alt="" />
                      <Image src={avatarsA4} sizes="48px" alt="" />
                      <Image src={avatarsA5} sizes="48px" alt="" />
                      <Image src={avatarsA2} sizes="48px" alt="" />
                    </span>
                    <span className="n-stars" role="img" aria-label="Five stars">
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
              <figure className="n-c mt n-q n-r">
                <span className="n-stars" role="img" aria-label="Five stars">
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                </span>
                <blockquote>
                  “Best website designer in the land! This is the second website that Habib designed, and he is by far the most talented and professional
                  designer I have ever worked with. … You won’t be disappointed!”
                </blockquote>
                <figcaption>
                  <Image src={reviewersDwaynedwilliams} sizes="48px" alt="" />
                  <span>
                    <b>dwaynedwilliams</b>
                    <span>Repeat Client · Verified Review</span>
                  </span>
                </figcaption>
              </figure>
              <figure className="n-c mt n-q n-r">
                <span className="n-stars" role="img" aria-label="Five stars">
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                </span>
                <blockquote>
                  “Really like the design provided, it’s exactly what I was looking for. Working with Habib was great. The site is exactly what I was looking
                  for design-wise and quite functional! Would certainly work with him again.”
                </blockquote>
                <figcaption>
                  <Image src={reviewersKorstone} sizes="48px" alt="" />
                  <span>
                    <b>korstone</b>
                    <span>Website Design · Verified Review</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="n-sec mi" aria-label="Frequently asked questions">
          <div className="n-w n-faq">
            <div className="lf n-r">
              <span className="s-tag">
                <i />
                FAQ
              </span>
              <h2 className="n-h2">
                Questions About
                <br />
                <span className="n-mu">E-commerce.</span>
              </h2>
              <div className="n-c wh">
                <span className="n-avs">
                  <Image src={founderHabibFace} sizes="48px" alt="" style={{ width: "52px", height: "52px" }} />
                </span>
                <p>
                  Still have a question?<small>Ask Habib on a free 30-minute call.</small>
                </p>
                <a href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer" aria-label="Book a free call">
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
            <div className="n-r">
              <div className="n-fq on" data-tc="sq:0">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:0" aria-expanded="true" data-te="sq:0">
                    Which platform is best for our store?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:0">
                  <div className="qa">
                    Shopify suits most stores. WooCommerce is a good fit for content-heavy brands, and a custom build for complex catalogs. We recommend one
                    after the first call.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:1">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:1" aria-expanded="false" data-te="sq:1">
                    Can you move our store from another platform?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:1" data-off="">
                  <div className="qa">
                    Yes. We move products, customers and order history where the platform allows, and redirect every old URL to its new page.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:2">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:2" aria-expanded="false" data-te="sq:2">
                    Can you add our products for us?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:2" data-off="">
                  <div className="qa">Yes. We can load your catalog, or set up a few products and train you to add the rest.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:3">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:3" aria-expanded="false" data-te="sq:3">
                    How long does a store take?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:3" data-off="">
                  <div className="qa">It depends on the platform and the size of your catalog. You get a timeline on day one and an update every week.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:4">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:4" aria-expanded="false" data-te="sq:4">
                    How is the price set?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:4" data-off="">
                  <div className="qa">
                    One fixed price, agreed after the first call. It depends on the platform, the size of your catalog and what the store needs to do. You see
                    the full price before any work starts.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:5">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:5" aria-expanded="false" data-te="sq:5">
                    Do we own the store and its accounts?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:5" data-off="">
                  <div className="qa">Yes. The store, domain and hosting or Shopify plan are set up in your name, with full admin access for your team.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:6">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:6" aria-expanded="false" data-te="sq:6">
                    Will the store be ready for Google?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:6" data-off="">
                  <div className="qa">
                    Yes. Product and collection pages get clear titles, descriptions and clean URLs. To grow search traffic over time, pair the store with our
                    SEO service.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:7">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:7" aria-expanded="false" data-te="sq:7">
                    Will the store work well on phones?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:7" data-off="">
                  <div className="qa">Yes. We design mobile pages first, because that is where many shoppers browse and buy.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:8">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:8" aria-expanded="false" data-te="sq:8">
                    Do you help after launch?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:8" data-off="">
                  <div className="qa">Yes. We stay available for fixes, updates, new products and new features whenever you need them.</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec wh" aria-label="Related services">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Related Services
                </span>
                <h2 className="n-h2">
                  Works Even Better
                  <br />
                  <span className="n-mu">Together.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">E-commerce pairs especially well with Search Engine Optimization, so shoppers find your products on Google.</p>
              </div>
            </div>
            <ScrollPile list=".n-rel" item=".n-rl" anchor="last" peek={{ x: 44, y: 34 }} />
            <div className="n-rel">
              <Link className="n-c n-rl" href={ROUTES.service.seo}>
                <span className="n-fr">
                  <Image src={svcSvcSeoB} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-search" />
                      </svg>
                    </span>
                    <span>Growth</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>Search Engine Optimization</h3>
                    <p>Found on Google by the right customers.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
              <Link className="n-c n-rl" href={ROUTES.service.automation}>
                <span className="n-fr">
                  <Image src={svcSvcAutoB} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-workflow" />
                      </svg>
                    </span>
                    <span>Growth</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>AI Automation</h3>
                    <p>Every lead answered, day and night.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
              <Link className="n-c n-rl" href={ROUTES.service.brand}>
                <span className="n-fr">
                  <Image src={svcKdCards} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-palette" />
                      </svg>
                    </span>
                    <span>Design</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>Brand Identity Design</h3>
                    <p>Logos and brand systems people remember.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
