// E-commerce page, "Four Steps To Your First Order": the four stages of a store build, and the test orders run on the
// staging store before launch. `icon` is a symbol of the site's icon sprite.
export type EcomStage = { name: string; text: string; parts: string[]; gate: string; gateValue: string };

export const ECOM_STAGES: EcomStage[] = [
  {
    name: "Plan",
    text: "Catalog, platform and payments agreed, with one fixed price.",
    parts: ["Catalog Setup"],
    gate: "You Approve",
    gateValue: "Platform And Price",
  },
  {
    name: "Design",
    text: "Home, collection, product and cart pages designed around your products.",
    parts: ["Store Design", "Search And Filters"],
    gate: "You Approve",
    gateValue: "Every Store Page",
  },
  {
    name: "Build",
    text: "Products, checkout and shipping set up on a staging store you can follow.",
    parts: ["Payments And Checkout", "Shipping And Taxes", "Cart Recovery"],
    gate: "You Review",
    gateValue: "Test Orders On Staging",
  },
  {
    name: "Launch",
    text: "The store goes live after the final test orders, then we train your team.",
    parts: ["Analytics", "Training"],
    gate: "You Receive",
    gateValue: "Your Store And Accounts",
  },
];

export const ECOM_TEST_ORDER: { name: string; icon: string }[] = [
  { name: "Add To Cart", icon: "cart" },
  { name: "Shipping Rate", icon: "navigation" },
  { name: "Tax At Checkout", icon: "file-text" },
  { name: "Card Or Wallet Payment", icon: "shield-check" },
  { name: "Order Confirmation Email", icon: "mail" },
  { name: "Sale Tracked In Analytics", icon: "chart-no-axes-column-increasing" },
];

export const ECOM_RECOVERY = { name: "Cart Recovery Email", icon: "repeat" };
