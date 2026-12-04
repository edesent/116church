import { ministryAreas } from "./content";

/**
 * Every form on the site, described once. The page renders the fields
 * (components/InterestForm.tsx) and the server checks the same list
 * (app/api/form/route.ts), so a field added here works in both places.
 *
 * To add a question: add a line to `fields`. To add a whole form: add a key
 * here and drop <InterestForm form="yourKey" /> on a page.
 */

export type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "long" | "checks" | "choice" | "yesno" | "consent";
  required?: boolean;
  /** For "checks" (pick several) and "choice" (pick one). */
  options?: string[];
  /** Sits beside the next field on wide screens. */
  half?: boolean;
  hint?: string;
};

export type FormDef = {
  /** The headline of the message the ministry receives. */
  subject: string;
  button: string;
  /** Small print under the button. */
  note?: string;
  sentTitle: string;
  sentText: string;
  /** Forms that can be sent with no name or contact details at all. */
  anonymous?: boolean;
  fields: Field[];
};

const who: Field[] = [
  { name: "name", label: "Full name", type: "text", required: true },
  { name: "email", label: "Email address", type: "email", half: true },
  { name: "phone", label: "Phone number", type: "tel", half: true },
];

export const forms = {
  foundation: {
    subject: "Foundational Team interest",
    button: "Join the Foundational Team",
    note: "Submitting this form expresses interest and begins the connection process. It does not automatically assign an individual to a ministry position or leadership role.",
    sentTitle: "Thank you",
    sentText: "We have your interest and somebody from 1:16 Church will be in touch to begin the connection process.",
    fields: [
      ...who,
      { name: "areas", label: "Which ministry areas are you interested in?", type: "checks", options: ministryAreas.map((a) => a.name), hint: "Choose as many as you like." },
      { name: "experience", label: "Do you have previous ministry experience?", type: "long" },
      { name: "gifts", label: "What gifts, skills or abilities would you like to contribute?", type: "long" },
      { name: "why", label: "What interests you about being a part of 1:16 Church?", type: "long" },
      { name: "more", label: "Additional information", type: "long" },
    ],
  },
  partner: {
    subject: "Vision Partner interest",
    button: "Become a Vision Partner",
    sentTitle: "Thank you",
    sentText: "We are grateful you want to help move the vision forward. Somebody from 1:16 Church will reach out.",
    fields: [
      ...who,
      { name: "organization", label: "Business or organization name (if applicable)", type: "text" },
      { name: "support", label: "How would you like to support the vision?", type: "checks", options: ["Volunteer", "Partner", "Give", "Spread the Word"] },
      { name: "more", label: "Additional information", type: "long" },
    ],
  },
  need: {
    subject: "Community need shared",
    button: "Share a Community Need",
    note: "Submitting a community need does not guarantee financial assistance or services.",
    sentTitle: "Thank you for telling us",
    sentText: "Effective outreach begins with listening. 1:16 Impact has what you shared.",
    fields: [
      ...who,
      { name: "organization", label: "Organization (if applicable)", type: "text" },
      { name: "need", label: "Community need or concern", type: "long", required: true },
      { name: "idea", label: "Suggested outreach opportunity", type: "long" },
      { name: "more", label: "Additional information", type: "long" },
    ],
  },
  serve: {
    subject: "1:16 Impact — wants to serve",
    button: "Serve With Us",
    sentTitle: "Let’s make an impact together",
    sentText: "We have your details and somebody from 1:16 Impact will reach out about next steps.",
    fields: [
      ...who,
      { name: "organization", label: "Organization or business name (if applicable)", type: "text" },
      { name: "involvement", label: "How would you like to get involved?", type: "checks", options: ["Volunteer", "Donate items", "Community partnership", "Financial support", "Future outreach opportunities"] },
      { name: "more", label: "Additional information", type: "long" },
    ],
  },
  prayer: {
    subject: "🙏 Prayer request",
    button: "Submit a Prayer Request",
    note: "Prayer requests remain private. Only authorized ministry leaders and prayer team members see them.",
    sentTitle: "We’re praying",
    sentText: "Your request has reached us. You don’t have to walk alone.",
    anonymous: true,
    fields: [
      { name: "name", label: "Name (optional)", type: "text", half: true },
      { name: "email", label: "Email address (optional)", type: "email", half: true },
      { name: "request", label: "Prayer request", type: "long", required: true },
      { name: "contactMe", label: "Would you like someone to contact you?", type: "yesno" },
      { name: "share", label: "May we share this with the prayer team?", type: "yesno" },
    ],
  },
  connect: {
    subject: "New connection",
    button: "Let’s Connect",
    sentTitle: "Thank you",
    sentText: "We have your message and somebody from 1:16 Church will get back to you.",
    fields: [
      { name: "name", label: "First and last name", type: "text", required: true },
      { name: "email", label: "Email address", type: "email", half: true },
      { name: "phone", label: "Phone number", type: "tel", half: true },
      { name: "heard", label: "How did you hear about us?", type: "text" },
      {
        name: "how",
        label: "How would you like to connect?",
        type: "checks",
        options: [
          "Learn more about 1:16 Church",
          "Attend a Bible study or gathering",
          "Join the Foundational Team",
          "Become a Vision Partner",
          "Participate in community outreach",
          "Connect with ministry leadership",
          "General inquiry",
        ],
      },
      { name: "message", label: "Additional message", type: "long" },
    ],
  },
  scoop: {
    subject: "1:16 Scoop sign-up",
    button: "Keep Me in the Loop",
    sentTitle: "You’re in the loop",
    sentText: "We will let you know what is happening at 1:16 Church.",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "email", label: "Email address", type: "email", half: true },
      { name: "phone", label: "Mobile number (optional)", type: "tel", half: true },
      { name: "emailOk", label: "Yes, email me updates from 1:16 Church.", type: "consent" },
      { name: "textOk", label: "Yes, text me updates from 1:16 Church. Message and data rates may apply; reply STOP at any time to opt out.", type: "consent" },
    ],
  },
} satisfies Record<string, FormDef>;

export type FormKind = keyof typeof forms;
