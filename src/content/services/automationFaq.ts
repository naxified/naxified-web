import type { FaqItem } from "@/content/home/faq";

// "Questions About AI Automation." on the AI Automation page, from its artboard. Rendered as the accordion and,
// word for word, as the page's FAQPage structured data (SEO audit, 21 Dec 2026).
export const AUTOMATION_FAQ: FaqItem[] = [
  {
    question: "What is customer journey automation?",
    answer:
      "It means the steps between a first inquiry and a repeat customer run on their own: replies, follow-ups, bookings, reminders, review requests and check-ins. Your team steps in for the conversations that need a person.",
  },
  {
    question: "Will AI send messages without our approval?",
    answer:
      "No. Automated texts and emails use templates you write or approve. Your AI assistant answers only from the business brain and rules you approve, and hands anything else to your team.",
  },
  {
    question: "Can AI answer our chats and messages?",
    answer:
      "Yes. Your AI assistant answers on your website chat, Facebook, Instagram and WhatsApp. It answers questions, collects details, offers your services and books appointments, using the brain we build for your business. Anything outside its rules goes to your team.",
  },
  {
    question: "What is the business brain?",
    answer:
      "It is everything your assistant knows about your business: your services, prices, hours, service areas, booking rules, common questions and tone of voice. We build it when we set up, you check it before launch, and it can be updated whenever your business changes.",
  },
  { question: "Will our messages sound robotic?", answer: "No. We write every message in your voice, and you approve the wording before anything goes live." },
  {
    question: "Which tools do you work with?",
    answer: "Common ones include n8n, Make, Zapier, GoHighLevel, HubSpot, Google Workspace, WhatsApp and Claude or ChatGPT for drafting.",
  },
  { question: "Do we need a new CRM?", answer: "Not necessarily. We start with the tools you already use and only suggest changes when they help." },
  {
    question: "Can you automate only part of the journey?",
    answer: "Yes. Many businesses start with one or two workflows, such as missed-call text back and appointment reminders, and add more later.",
  },
  { question: "What happens if something breaks?", answer: "We document every workflow, set up alerts and stay available to fix issues." },
  {
    question: "How is the price set?",
    answer:
      "One fixed price, agreed after we map your workflow. It depends on how many tools connect and how many paths need building. You see the full price before any work starts.",
  },
  {
    question: "Do you train our team?",
    answer: "Yes. You get documentation for every workflow and a walkthrough, so your team knows what runs and how to step in.",
  },
];
