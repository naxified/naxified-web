import { describe, expect, it } from "vitest";
import { programName } from "@/content/partners/programs";
import { isPartnerApplication, partnerEmail, partnerSchema } from "./partnerForm";

const base = { kind: "partner", program: "white-label", name: " Jane Carter ", email: "jane@agency.com" };

describe("isPartnerApplication", () => {
  it("tells a partner application from a project message", () => {
    expect(isPartnerApplication(base)).toBe(true);
    expect(isPartnerApplication({ name: "Jane", email: "jane@co.com" })).toBe(false);
    expect(isPartnerApplication(null)).toBe(false);
    expect(isPartnerApplication("partner")).toBe(false);
  });
});

describe("partnerSchema", () => {
  it("accepts a full application and trims it", () => {
    const a = partnerSchema.parse({ ...base, role: "Agency", services: ["SEO & AEO", "Website Design"], volume: "3 to 5", message: " Hi " });
    expect(a).toMatchObject({ name: "Jane Carter", site: "", role: "Agency", channels: [], message: "Hi", nx_hp: "" });
  });

  it("refuses a missing name, a bad email, an unknown program, role or choice", () => {
    expect(partnerSchema.safeParse({ ...base, name: "" }).success).toBe(false);
    expect(partnerSchema.safeParse({ ...base, email: "jane" }).success).toBe(false);
    expect(partnerSchema.safeParse({ ...base, program: "reseller" }).success).toBe(false);
    expect(partnerSchema.safeParse({ ...base, role: "Hacker" }).success).toBe(false);
    expect(partnerSchema.safeParse({ ...base, services: ["Logos"] }).success).toBe(false);
    expect(partnerSchema.safeParse({ ...base, channels: ["Spam"] }).success).toBe(false);
    expect(partnerSchema.safeParse({ ...base, kind: "contact" }).success).toBe(false);
  });
});

describe("partnerEmail", () => {
  it("marks an application whose bot trap was filled", () => {
    expect(partnerEmail(partnerSchema.parse(base)).subject).toBe("Partner application: Jane Carter (White Label Partner)");
    expect(partnerEmail(partnerSchema.parse({ ...base, nx_hp: "x" })).subject).toBe("[Possible spam] Partner application: Jane Carter (White Label Partner)");
  });
});

describe("programName", () => {
  it("names each program as the page does", () => {
    expect(programName("white-label")).toBe("White Label Partner");
    expect(programName("affiliate")).toBe("Affiliate Partner");
  });
});

describe("partnerEmail", () => {
  it("names the applicant and program, and lists the white label answers", () => {
    const { subject, text } = partnerEmail(partnerSchema.parse({ ...base, role: "Agency", services: ["SEO & AEO"], volume: "3 to 5", channels: ["Events"] }));
    expect(subject).toBe("Partner application: Jane Carter (White Label Partner)");
    expect(text).toContain("Program:   White Label Partner");
    expect(text).toContain("You are a: Agency");
    expect(text).toContain("Services:  SEO & AEO");
    expect(text).toContain("Projects:  3 to 5 a quarter");
    expect(text).not.toContain("Referring");
    expect(text).toContain("(No message)");
  });

  it("lists how an affiliate will refer clients, and nothing of white label", () => {
    const { subject, text } = partnerEmail(partnerSchema.parse({ ...base, program: "affiliate", channels: ["My Network", "Events"], message: "A dentist." }));
    expect(subject).toBe("Partner application: Jane Carter (Affiliate Partner)");
    expect(text).toContain("Referring: My Network, Events");
    expect(text).toContain("You are a: Not chosen yet");
    expect(text).not.toContain("Services");
    expect(text).toContain("A dentist.");
  });
});
