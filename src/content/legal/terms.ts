// DRAFT: this text is a draft written from what the website actually does. It must be reviewed by the client's
// lawyer before launch. To confirm with the client: the legal name and address, the governing law and courts
// (written here as the State of Georgia, USA, and the courts in DeKalb County, as a placeholder), and the cap on
// liability for using the website (written here as US$100).
import { OFFICES } from "@/content/contact/contact";
import { SITE } from "@/content/site";
import { ROUTES } from "@/lib/routes";
import type { LegalDocument } from "./types";

const [usOffice] = OFFICES;
const email = { text: SITE.email, href: SITE.links.email };

export const TERMS_OF_USE: LegalDocument = {
  name: "Terms Of Use",
  title: "The Rules For",
  accent: "Using This Website.",
  lead: "What you can expect from this website, what we ask of you, and where a real project agreement takes over. Short sentences, no traps.",
  updated: { iso: "2026-12-29", label: "29 December 2026" },
  highlights: [
    { icon: "globe", title: "Free To Browse", text: "Read, share and link to any page. Just do not misuse the site." },
    { icon: "file-text", title: "Projects Are Separate", text: "Client work is governed by its own written proposal or agreement." },
    { icon: "badge-check", title: "Honest Information", text: "We keep the site accurate, but it is a guide, not a guarantee." },
    { icon: "handshake", title: "Nothing Binding Yet", text: "A message or a call never commits you, or us, to anything." },
  ],
  sections: [
    {
      id: "about-these-terms",
      title: "About These Terms",
      summary: "These terms cover using this website. Your project, if we work together, has its own agreement.",
      body: [
        {
          type: "p",
          text: `This website is run by ${SITE.legalName} ("${SITE.name}", "we", "us"), based at ${usOffice?.address ?? "Decatur, Georgia, USA"}. These terms apply to anyone who visits or uses it. By using the site, you agree to them. If you do not agree, please do not use the site.`,
        },
        {
          type: "p",
          text: "These terms are about the website only. The work we do for clients, such as brand identity, website design and development, e-commerce, SEO and AEO, and AI automation, is governed by each project's own written proposal or agreement. Our partner programs are governed by a separate partner agreement. If anything here differs from one of those agreements, the agreement wins.",
        },
        {
          type: "p",
          text: ["How we handle personal information is explained in our ", { text: "Privacy Policy", href: ROUTES.privacy }, "."],
        },
      ],
    },
    {
      id: "using-the-site",
      title: "Using The Site",
      body: [
        { type: "p", text: "You are welcome to read, share and link to any page. When you use the site, please do not:" },
        {
          type: "list",
          items: [
            "break the law, or help anyone else break it",
            "try to get into parts of the site, the server or our systems that are not meant for you",
            "test the site for weaknesses, overload it, or send automated traffic that slows it down for others",
            "send spam, malware or misleading messages through the forms, or use someone else's name or email",
            "copy the site's content in bulk, or use it to train AI models, without our written permission",
          ],
        },
        {
          type: "p",
          text: "The forms limit how many messages one visitor can send in a short time. We may block access from anyone who misuses the site.",
        },
      ],
    },
    {
      id: "our-content",
      title: "Our Content And Brand",
      summary: "The site's design, words and graphics are ours. Share links freely, but do not copy the work.",
      body: [
        {
          type: "p",
          text: `The website's design, text, graphics, illustrations, animations and code, and the ${SITE.name} name and logo, belong to ${SITE.legalName} or are used with permission. They are protected by copyright and trademark law.`,
        },
        {
          type: "p",
          text: "You may view the pages, print or save a copy for your own reference, and quote short parts with a link back to the page. You may not copy, adapt or reuse our designs, text or code for your own website or business, or use our name or logo in a way that suggests we endorse you, without our written permission.",
        },
      ],
    },
    {
      id: "portfolio",
      title: "Our Portfolio And Client Work",
      body: [
        {
          type: "p",
          text: "The projects and case studies on this site show design work by Naxified. Some of it was made for clients. Some of it is concept work for brands we made up, and the pages of those projects say so. Names, logos, products and trademarks belong to their owners, and showing them here does not mean they endorse anything beyond what they said themselves.",
        },
        {
          type: "p",
          text: "Where a project's website is online, its owner runs it and may have changed it since we worked on it. Results described in a case study were achieved for that client, at that time, in that market. Your results will depend on your own business.",
        },
        {
          type: "p",
          text: "Once a client has paid for a project, the brand files, website, code, content and design files we made for them belong to them, as their agreement sets out. If you are one of our clients and would like your work taken off this site, tell us and we will remove it.",
        },
      ],
    },
    {
      id: "reviews",
      title: "Reviews And Testimonials",
      body: [
        {
          type: "p",
          text: "The reviews and video reviews on this site come from real clients, in their own words. We may shorten a review or fix a typo, but we never change what it means. The video reviews are hosted on Vimeo. We do not pay for reviews.",
        },
        {
          type: "p",
          text: "A review describes one client's experience. It is not a promise that your project will go the same way.",
        },
      ],
    },
    {
      id: "no-guarantees",
      title: "Information On This Site",
      summary: "We work to keep the site accurate and honest, but it is general information, not a promise or professional advice.",
      body: [
        {
          type: "p",
          text: "We write the site carefully and keep it up to date, but it is general information about our services, not legal, financial, tax or other professional advice. Prices, timelines, examples and figures on the site are a guide. What we will actually do, by when and for how much, is set in your written proposal.",
        },
        {
          type: "p",
          text: [
            "No honest agency can promise certain results, and we do not. In particular, we do not guarantee first place on Google, a set number of new customers, results in a set time, a mention in AI answers, or rankings that never change. Our ",
            { text: "SEO & AEO page", href: ROUTES.service.seo },
            " explains what we do promise.",
          ],
        },
      ],
    },
    {
      id: "enquiries",
      title: "Enquiries, Calls And Proposals",
      summary: "Sending a message or booking a call is free and commits you to nothing. Work starts only once we both agree in writing.",
      body: [
        {
          type: "p",
          text: "You can contact us through the form, by email, by WhatsApp or by phone, and book a free call. None of these creates a contract or commits you to anything, and they do not commit us to take on a project.",
        },
        {
          type: "p",
          text: "If we send you a proposal or a quote, it says what is included, the timeline, the price and how long it stays open. A project starts only once you accept the proposal or sign an agreement in writing, and its terms then apply.",
        },
        {
          type: "p",
          text: "Please make sure what you send us is accurate, and only send material you have the right to share.",
        },
      ],
    },
    {
      id: "partners",
      title: "Partner Programs",
      body: [
        {
          type: "p",
          text: [
            "Our ",
            { text: "Partnership page", href: ROUTES.partners },
            " describes our white label and affiliate programs. Applying through the page does not make you a partner or create any agreement. We review each application and may accept or decline it.",
          ],
        },
        {
          type: "p",
          text: "The commission, when it is earned, the credit window, payouts and everything else about a partnership are set in the partner agreement you sign. The page summarises them, and the earnings calculator is only an estimate. If the page and your partner agreement differ, the agreement wins.",
        },
      ],
    },
    {
      id: "other-websites",
      title: "Links To Other Websites",
      body: [
        {
          type: "p",
          text: "The site links to other websites and services, such as WhatsApp, Cal.com, Vimeo, Google Maps, and our social media profiles. We do not control those sites and are not responsible for their content, availability or privacy practices. Their own terms apply when you use them.",
        },
      ],
    },
    {
      id: "availability",
      title: "Changes To The Site",
      body: [
        {
          type: "p",
          text: "We improve the site often, so pages, services and content may change or be removed without notice. We aim to keep the site available at all times, but we cannot promise it will always be online or free of errors.",
        },
      ],
    },
    {
      id: "liability",
      title: "Our Liability",
      summary: "The website is provided as it is. If something on it goes wrong, our responsibility for the website is limited.",
      body: [
        {
          type: "p",
          text: 'The website is provided "as is" and "as available". As far as the law allows, we make no warranties about it, such as that it is fit for a particular purpose or free of viruses.',
        },
        {
          type: "p",
          text: "As far as the law allows, we are not liable for any indirect or consequential loss, or for lost profits, revenue, data or business opportunities, that comes from using the website or relying on its content. Our total liability for anything to do with using the website is limited to US$100.",
        },
        {
          type: "p",
          text: "Nothing in these terms limits liability that cannot be limited by law, such as for fraud, or your rights as a consumer where you live. Our responsibility for client work is set in each project's agreement, not here.",
        },
      ],
    },
    {
      id: "governing-law",
      title: "Governing Law And Disputes",
      body: [
        {
          type: "p",
          text: "These terms are governed by the laws of the State of Georgia, USA. If a dispute about the website cannot be settled by talking to us first, it will be decided by the state or federal courts in DeKalb County, Georgia.",
        },
        {
          type: "p",
          text: "If you use the site as a consumer, you also keep any protection the law of your own country gives you, and you can bring a claim in your own courts where that law allows it.",
        },
      ],
    },
    {
      id: "changes",
      title: "Changes To These Terms",
      body: [
        {
          type: "p",
          text: "We may update these terms from time to time and will change the date at the top of the page when we do. The version on this page when you use the site is the one that applies. If any part of these terms cannot be enforced, the rest still applies.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact Us",
      body: [
        {
          type: "p",
          text: [
            "Questions about these terms? Email ",
            email,
            `, call or WhatsApp ${SITE.phone}, or write to ${SITE.legalName}, ${usOffice?.address ?? "Decatur, Georgia, USA"}.`,
          ],
        },
      ],
    },
  ],
  contact: {
    title: "Questions About",
    accent: "These Terms?",
    text: "If anything here is unclear, ask us. Habib replies within one business day, with a straight answer.",
  },
  related: {
    name: "Privacy Policy",
    href: ROUTES.privacy,
    text: "What we collect and how we use it.",
  },
};
