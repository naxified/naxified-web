// Website Development page, "Connected To The Tools You Already Use": what a visitor does on the site, the tool it
// lands in, and what arrives there. The hub plays them in this order; the logos are matched by `tool`.
export type Integration = {
  event: string;
  eventText: string;
  tool: "hubspot" | "gohighlevel" | "whatsapp" | "ganalytics" | "automation";
  toolName: string;
  toolText: string;
  // what arrives in the tool when it plays
  arrives: string;
};

export const INTEGRATIONS: Integration[] = [
  {
    event: "Contact Form",
    eventText: "A visitor sends an enquiry",
    tool: "hubspot",
    toolName: "HubSpot",
    toolText: "Saved as a new contact in your CRM",
    arrives: "+1 new contact",
  },
  {
    event: "Booking Request",
    eventText: "A visitor picks a time",
    tool: "gohighlevel",
    toolName: "GoHighLevel",
    toolText: "Added to your calendar and pipeline",
    arrives: "Booked · Thu 3:30 PM",
  },
  {
    event: "Chat Button",
    eventText: "A visitor taps to message you",
    tool: "whatsapp",
    toolName: "WhatsApp",
    toolText: "Opens a chat with your team",
    arrives: "New chat from Sam",
  },
  {
    event: "Every Page Visit",
    eventText: "Someone browses your site",
    tool: "ganalytics",
    toolName: "Google Analytics",
    toolText: "Visits and form sends tracked as events",
    arrives: "page_view · +1 event",
  },
  {
    event: "Anything Else",
    eventText: "The rest of your tools",
    tool: "automation",
    toolName: "Make And n8n",
    toolText: "Linked to the rest of your apps",
    arrives: "Workflow ran · 4 apps",
  },
];
