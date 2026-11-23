// DRAFT: this text is a draft written from what the website actually does. It must be reviewed by the client's
// lawyer before launch. To confirm with the client: the legal name and address of the data controller, how long
// enquiries and the web server's logs are kept (written here as two years and 30 days), the hosting provider and
// where the server is, the business email provider, and whether a CDN such as Cloudflare sits in front of the
// site (it can set a strictly necessary security cookie, which section 4 would then have to name).
import { OFFICES } from "@/content/contact/contact";
import { SITE } from "@/content/site";
import { ROUTES } from "@/lib/routes";
import type { LegalDocument } from "./types";

const [usOffice] = OFFICES;
const email = { text: SITE.email, href: SITE.links.email };
const whatsapp = { text: "WhatsApp", href: SITE.links.whatsapp };

export const PRIVACY_POLICY: LegalDocument = {
  name: "Privacy Policy",
  title: "How We Handle",
  accent: "Your Information.",
  lead: "What this website collects, why, who sees it and how long we keep it, in plain words. The short version: only what you choose to send us, used only to reply.",
  updated: { iso: "2026-11-23", label: "23 November 2026" },
  highlights: [
    { icon: "eye-off", title: "No Tracking", text: "No analytics, advertising or tracking cookies, and no pixels." },
    { icon: "send", title: "Only What You Send", text: "We collect what you type into a form or send us yourself." },
    { icon: "lock", title: "Never Sold", text: "We do not sell your details or share them for advertising." },
    { icon: "user-plus", title: "Yours To Control", text: "Ask to see, correct or delete your details at any time." },
  ],
  sections: [
    {
      id: "who-we-are",
      title: "Who We Are",
      body: [
        {
          type: "p",
          text: `${SITE.name} is a design, development and growth studio. We design brands and websites, build websites and online stores, and help businesses with SEO, AI search and automation, for clients in several countries.`,
        },
        {
          type: "p",
          text: `The website is run by ${SITE.legalName}, based at ${usOffice?.address ?? "Decatur, Georgia, USA"}, with a design and development studio in Noakhali, Bangladesh. When this policy says "we", "us" or "our", it means ${SITE.legalName}. We decide how the information you send through this website is used, so for data protection law we are its controller.`,
        },
      ],
    },
    {
      id: "what-this-covers",
      title: "What This Policy Covers",
      body: [
        {
          type: "p",
          text: "This policy covers this website and the messages you send us through it, or by email, WhatsApp or phone after finding us here. It explains what we collect, why, and the choices you have.",
        },
        {
          type: "p",
          text: "When you become a client or a partner, your written proposal or agreement also sets out how we handle the files, accounts and data we work with during the project. If the two ever differ, the agreement wins.",
        },
      ],
    },
    {
      id: "what-we-collect",
      title: "What We Collect",
      summary: "Only what you choose to send us, plus the basic technical details every website receives when you visit it.",
      body: [
        { type: "p", text: "We collect information in these ways, and no others:" },
        {
          type: "cards",
          items: [
            {
              title: "The Contact Form",
              text: "Your name and email (required), and if you add them, your company or website, phone or WhatsApp number, the services you are interested in, your budget range and your message.",
            },
            {
              title: "The Partner Application",
              text: "The program you apply for, your name and email, and if you add them, your company or website, what kind of business you run, the services or referral channels you choose, your expected volume and your message.",
            },
            {
              title: "Email, WhatsApp And Phone",
              text: "When you write or call, we receive what you send us and the details that come with it, such as your email address, phone number and the name on your account.",
            },
            {
              title: "Technical Details",
              text: "Like every website, our server receives your IP address, browser type, the page you asked for and the time. We use these to keep the site running and secure.",
            },
          ],
        },
        {
          type: "p",
          text: "Please do not send passwords, payment card numbers or health information through the forms. If a project needs access to an account, we agree a safe way to share it first.",
        },
        {
          type: "p",
          text: "We do not buy contact lists, and we do not collect information about you from data brokers or social networks.",
        },
      ],
    },
    {
      id: "cookies",
      title: "Cookies And Tracking",
      summary: "This site sets no cookies of its own and uses no analytics, advertising or tracking tools.",
      body: [
        {
          type: "p",
          text: "This website does not set cookies of its own. It uses no analytics service, no advertising or social media pixels, and no session recording. It does not store anything in your browser to recognise you on a later visit, so there is no cookie banner to accept.",
        },
        {
          type: "p",
          text: "Our fonts and images are served from our own server, so your browser does not contact Google Fonts or a third-party image service when you read a page. The text of some pages is managed in Sanity, our content system, but our server fetches it, not your browser.",
        },
        {
          type: "p",
          text: "The video reviews open on Vimeo, the booking link opens Cal.com, the chat links open WhatsApp and the office addresses open Google Maps. Those sites may set their own cookies once you visit them (see section 13). If we ever add analytics or another tool that uses cookies, we will update this policy first and ask for your consent where the law requires it.",
        },
      ],
    },
    {
      id: "how-we-use-it",
      title: "Why We Use It And Our Legal Bases",
      summary: "We use your details to answer you, to prepare a proposal if you ask for one, and to keep the site safe. Nothing else.",
      body: [
        { type: "p", text: "We use the information we collect to:" },
        {
          type: "list",
          items: [
            "reply to your message and answer your questions",
            "arrange a call and prepare a proposal or quote when you ask for one",
            "review a partner application and, if it is approved, set up the partnership",
            "keep a record of what we discussed, so you do not have to repeat yourself",
            "protect the site and the forms from spam, abuse and attacks",
            "meet our legal, tax and accounting obligations",
          ],
        },
        {
          type: "p",
          text: "We do not add you to a mailing list or send you marketing because you contacted us. We do not use your details for automated decisions or profiling.",
        },
        {
          type: "p",
          text: "If you are in the European Economic Area or the United Kingdom, the law asks us to name a legal basis for each use. We rely on:",
        },
        {
          type: "list",
          items: [
            "steps you ask us to take before a contract, such as preparing a proposal (Article 6(1)(b) GDPR)",
            "our legitimate interests in answering enquiries, running our business and keeping the site secure, which we balance against your rights (Article 6(1)(f))",
            "a legal obligation, for records we must keep by law (Article 6(1)(c))",
            "your consent, where we ask for it, which you can withdraw at any time (Article 6(1)(a))",
          ],
        },
      ],
    },
    {
      id: "who-we-share-it-with",
      title: "Who We Share It With",
      summary: "Only the services that run the site and our email for us, and only what they need. We never sell your details.",
      body: [
        {
          type: "p",
          text: "We do not sell your personal information, and we do not share it with anyone for advertising. We pass it only to these people and services, and only what they need:",
        },
        {
          type: "cards",
          items: [
            {
              title: "Resend",
              text: "Delivers the contact form and partner application to our inbox as an email. It handles the message only to deliver it.",
            },
            {
              title: "Our Hosting Provider",
              text: "Runs the server the website lives on, which receives the technical details every visit sends.",
            },
            {
              title: "Our Email Provider",
              text: "Stores the emails we send and receive, including the messages the forms deliver.",
            },
            {
              title: "Our Team",
              text: "The people at Naxified who need to read your message to answer it or work on your project, in the United States and in Bangladesh.",
            },
          ],
        },
        {
          type: "p",
          text: "These providers act on our instructions and may not use your details for their own purposes. When you choose to book a call on Cal.com or message us on WhatsApp, those services also handle what you send under their own privacy policies.",
        },
        {
          type: "p",
          text: "We may also share information when the law requires it, to protect our rights or someone's safety, with professional advisers such as our lawyers and accountants, or with a buyer if our business is ever sold, who would have to respect this policy.",
        },
      ],
    },
    {
      id: "international-transfers",
      title: "International Transfers",
      body: [
        {
          type: "p",
          text: "We work from the United States and Bangladesh, and the services we use may store data in the United States or other countries. So your details may be handled outside the country you live in, including outside the European Economic Area and the United Kingdom.",
        },
        {
          type: "p",
          text: "When we transfer personal data from the EEA or the UK, we use the safeguards the law provides, such as the European Commission's Standard Contractual Clauses and the UK's equivalent, or a provider's certification under the EU-US Data Privacy Framework. Ask us if you would like to know more.",
        },
      ],
    },
    {
      id: "how-long-we-keep-it",
      title: "How Long We Keep It",
      summary: "No longer than we need it. Enquiries that do not become projects are deleted after two years.",
      body: [
        {
          type: "list",
          items: [
            "Enquiries and partner applications that do not lead to work: up to two years after our last contact, so we can pick up the conversation if you come back, then deleted.",
            "Client and partner records: for as long as we work together, then as long as tax, accounting and contract law require.",
            "The web server's technical logs: usually no more than 30 days, unless we need them longer to look into a security problem.",
            "The form's spam check: your IP address is held in the server's memory for ten minutes to limit how many messages one visitor can send, and never written to disk.",
          ],
        },
        { type: "p", text: "You can ask us to delete your details sooner; see section 10." },
      ],
    },
    {
      id: "your-rights",
      title: "Your Rights",
      summary: "You can ask what we hold about you, have it corrected or deleted, and object to how we use it. It is free.",
      body: [
        { type: "p", text: "Wherever you live, you can ask us to:" },
        {
          type: "cards",
          items: [
            { title: "See It", text: "Tell you what personal information we hold about you and give you a copy." },
            { title: "Correct It", text: "Fix anything that is wrong or out of date." },
            { title: "Delete It", text: "Erase your details, unless the law requires us to keep them." },
            { title: "Object Or Restrict", text: "Stop or limit how we use your details, including any use based on our legitimate interests." },
          ],
        },
        {
          type: "p",
          text: "In the EEA and the UK, the GDPR and UK GDPR also give you the right to data portability, to withdraw consent at any time, and to complain to your data protection authority, such as the Information Commissioner's Office in the UK. We would like the chance to help first, so please contact us before you complain.",
        },
        {
          type: "p",
          text: "In California and other US states with privacy laws, you can ask to know, correct and delete the personal information we hold, and to opt out of its sale or sharing for targeted advertising. We do not sell or share personal information in that way. We will not treat you differently for using any of these rights.",
        },
      ],
    },
    {
      id: "using-your-rights",
      title: "How To Use Your Rights",
      body: [
        {
          type: "p",
          text: [
            "Email us at ",
            email,
            " or message us on ",
            whatsapp,
            " and say what you would like us to do. You do not need a special form, and it costs nothing.",
          ],
        },
        {
          type: "p",
          text: "We may ask you to confirm your identity first, usually by replying from the email address you used with us. We answer within one month, or within 45 days where US state law sets that time. Someone you authorise can also ask on your behalf, with your written permission.",
        },
      ],
    },
    {
      id: "security",
      title: "How We Protect It",
      body: [
        {
          type: "p",
          text: "The whole site is served over HTTPS, so what you type into a form is encrypted on its way to us. The server checks every message again before sending it, limits how many messages one visitor can send, and logs that a message was sent without recording what it said. Only the people who need it can open our inbox and project files.",
        },
        {
          type: "p",
          text: "No website or email system is perfectly secure, so we cannot promise that nothing will ever go wrong. If a breach affects your details, we will tell you and the authorities where the law requires it.",
        },
      ],
    },
    {
      id: "children",
      title: "Children",
      body: [
        {
          type: "p",
          text: "This website is for businesses and is not aimed at children. We do not knowingly collect personal information from anyone under 16. If you think a child has sent us their details, tell us and we will delete them.",
        },
      ],
    },
    {
      id: "other-websites",
      title: "Links To Other Websites",
      body: [
        {
          type: "p",
          text: "This site links to other websites and services, such as WhatsApp, Cal.com, Vimeo, Google Maps, LinkedIn, Instagram, Facebook and Dribbble, and to websites we built for our clients. Once you follow a link, that site's own privacy policy applies, not this one. We only pass on the address of our website when you click, never your details.",
        },
      ],
    },
    {
      id: "changes",
      title: "Changes To This Policy",
      body: [
        {
          type: "p",
          text: "We will update this policy when the website or the way we work changes, and change the date at the top of the page. If a change affects how we use information you have already sent us, we will tell you before it applies.",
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
            "For any question about this policy or your details, email ",
            email,
            ", message us on ",
            whatsapp,
            ` or call ${SITE.phone}. You can also write to ${SITE.legalName}, ${usOffice?.address ?? "Decatur, Georgia, USA"}. Read our `,
            { text: "Terms Of Use", href: ROUTES.terms },
            " for the rules of using the site.",
          ],
        },
      ],
    },
  ],
  contact: {
    title: "Questions About",
    accent: "Your Information?",
    text: "Ask us anything about this policy, or ask to see, correct or delete your details. Habib replies within one business day.",
  },
  related: {
    name: "Terms Of Use",
    href: ROUTES.terms,
    text: "The rules for using this website.",
  },
};
