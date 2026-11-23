import { describe, expect, it } from "vitest";
import { checkRequired, contactEmail, contactSchema, firstName, servicesLabel } from "./contactForm";

describe("checkRequired", () => {
  it("asks for a name and a valid email", () => {
    expect(checkRequired("", "nope")).toEqual({ name: "Please add your name.", email: "Please enter a valid email address." });
    expect(checkRequired("Jane", "jane@company.com")).toEqual({});
    expect(checkRequired("  ", "jane@company")).toEqual({ name: "Please add your name.", email: "Please enter a valid email address." });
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
    expect(m).toMatchObject({ name: "Jane", email: "jane@co.com", site: "", phone: "", message: "Hi", company: "" });
  });

  it("refuses a missing name, a bad email, an unknown service or a filled honeypot", () => {
    expect(contactSchema.safeParse({ name: "", email: "jane@co.com" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Jane", email: "jane" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Jane", email: "jane@co.com", services: ["Hacking"] }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Jane", email: "jane@co.com", company: "Spam Inc" }).success).toBe(false);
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

  it("keeps the subject short when nothing was chosen", () => {
    expect(contactEmail(contactSchema.parse({ name: "Jane", email: "jane@co.com" })).subject).toBe("New project: Jane");
  });
});
