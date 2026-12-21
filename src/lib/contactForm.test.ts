import { describe, expect, it } from "vitest";
import { z } from "@/lib/zod";
import { checkRequired, contactEmail, contactSchema, firstName, isTrapped, servicesLabel, SPAM_NOTE } from "./contactForm";
import { EMAIL } from "./formFields";

describe("checkRequired", () => {
  it("asks for a name and a valid email", () => {
    expect(checkRequired("", "nope")).toEqual({ name: "Please add your name.", email: "Please enter a valid email address." });
    expect(checkRequired("Jane", "jane@company.com")).toEqual({});
    expect(checkRequired("  ", "jane@company")).toEqual({ name: "Please add your name.", email: "Please enter a valid email address." });
    // commas, quotes and brackets would make an address the mail service refuses as reply-to
    expect(checkRequired("Jane", "a,b@company.com").email).toBeDefined();
    expect(checkRequired("Jane", "<jane>@company.com").email).toBeDefined();
  });

  it("checks the email in the browser exactly as the server does, without zod", () => {
    expect(EMAIL.source).toBe(z.regexes.email.source);
  });
});

describe("servicesLabel", () => {
  it("shows the first choice and how many more", () => {
    expect(servicesLabel([])).toBe("Select services");
    expect(servicesLabel(["SEO & AEO"])).toBe("SEO & AEO");
    expect(servicesLabel(["SEO & AEO", "AI Automation", "Website Design"])).toBe("SEO & AEO +2");
  });
});

describe("firstName", () => {
  it("takes the first word of the name", () => {
    expect(firstName("  Jane   Carter ")).toBe("Jane");
  });
});

describe("contactSchema", () => {
  it("accepts a full message and trims it", () => {
    const m = contactSchema.parse({ name: " Jane ", email: "jane@co.com", services: ["SEO & AEO"], budget: "Under $2,000", message: " Hi " });
    expect(m).toMatchObject({ name: "Jane", email: "jane@co.com", site: "", phone: "", message: "Hi", nx_hp: "" });
  });

  it("refuses a missing name, a bad email or an unknown service", () => {
    expect(contactSchema.safeParse({ name: "", email: "jane@co.com" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "\n\t", email: "jane@co.com" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Jane", email: "jane" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Jane", email: "a,b@co.com" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Jane", email: "jane@co.com", services: ["Hacking"] }).success).toBe(false);
  });

  it("keeps one-line fields on one line", () => {
    const m = contactSchema.parse({ name: "Jane\r\nBcc: x@y.com", email: "jane@co.com", phone: "+1\n555" });
    expect(m.name).toBe("Jane Bcc: x@y.com");
    expect(m.phone).toBe("+1 555");
  });

  it("accepts a filled bot trap, so the message is marked rather than lost", () => {
    expect(isTrapped(contactSchema.parse({ name: "Jane", email: "jane@co.com" }))).toBe(false);
    expect(isTrapped(contactSchema.parse({ name: "Jane", email: "jane@co.com", nx_hp: "x" }))).toBe(true);
    // the old field name, from a page opened before the rename
    expect(isTrapped(contactSchema.parse({ name: "Jane", email: "jane@co.com", company: "Acme" }))).toBe(true);
  });
});

describe("contactEmail", () => {
  it("names the sender and what they want in the subject, and lists every field", () => {
    const m = contactSchema.parse({
      name: "Jane Carter",
      email: "jane@co.com",
      services: ["Website Design", "SEO & AEO", "AI Automation"],
      message: "A new site.",
    });
    const { subject, text } = contactEmail(m);
    expect(subject).toBe("New project: Jane Carter (Website Design, SEO & AEO +1)");
    expect(text).toContain("Email:    jane@co.com");
    expect(text).toContain("Budget:   Not chosen yet");
    expect(text).toContain("A new site.");
  });

  it("marks a message whose bot trap was filled", () => {
    const { subject, text } = contactEmail(contactSchema.parse({ name: "Jane", email: "jane@co.com", nx_hp: "x" }));
    expect(subject).toBe("[Possible spam] New project: Jane");
    expect(text).toContain(SPAM_NOTE);
  });

  it("keeps the subject short when nothing was chosen", () => {
    expect(contactEmail(contactSchema.parse({ name: "Jane", email: "jane@co.com" })).subject).toBe("New project: Jane");
  });
});
