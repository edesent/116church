/**
 * The church's own words, from their website outline (December 2026).
 * Lists that appear on more than one page live here so they are edited once.
 * Dates, links, giving and people live in site.ts.
 */

export const lines = {
  three: ["A Call to Holiness", "A Life Set Apart", "Walking the Highway of Holiness"],
  refs: "1 Peter 1:16 | Isaiah 35:8",
  foundation: "Rooted in Christ. Built on Holiness. United in Purpose.",
  partnership: "A kingdom partnership to reach the lost, restore hope, live holy and walk in destiny together.",
  mission:
    "Our mission is to reach the lost, make disciples and equip individuals to live a life of holiness through biblical teaching, authentic worship, prayer, spiritual development and community outreach.",
  vision:
    "Our vision is to establish a Christ-centered church that raises up a generation of believers who are rooted in the Word, led by the Holy Spirit and committed to living a life set apart for God.",
};

export const values = [
  { name: "Christ-Centered", text: "Jesus Christ is the foundation of everything we do." },
  { name: "Biblical Truth", text: "The Word of God is our authority and guide." },
  { name: "Holiness", text: "Living a life surrendered and set apart for God." },
  { name: "Discipleship", text: "Developing spiritually mature believers who make disciples." },
  { name: "Prayer & Worship", text: "Cultivating an authentic relationship with God." },
  { name: "Unity", text: "Walking together as one body with one Kingdom purpose." },
  { name: "Servanthood", text: "Demonstrating the love of Christ through service and community outreach." },
];

/** Home page, "Be a Part of the Vision". */
export const involved = [
  { name: "Volunteer With Us", text: "Contribute your time through community outreach, special events and ministry initiatives.", href: "/foundation#vision-partners" },
  { name: "Partner With Us", text: "Establish meaningful partnerships as a business, organization, church or ministry.", href: "/foundation#vision-partners" },
  { name: "Sponsor an Initiative", text: "Support specific outreach projects, events and community initiatives.", href: "/impact#be-the-impact" },
  { name: "Spread the Word", text: "Share our content, promote upcoming events and introduce others to 1:16 Church.", href: "/connect#follow" },
  { name: "Contribute Resources", text: "Support the ministry through supplies, equipment, materials or other nonfinancial contributions.", href: "/foundation#vision-partners" },
  { name: "Giving", text: "Financially support the vision, development and mission of 1:16 Church.", href: "/give" },
];

export const gatherings = [
  "Bible studies every other Saturday at 6 PM",
  "Children’s Bible studies",
  "Worship gatherings",
  "Prayer gatherings",
  "Upcoming events",
];

export const expect = [
  "A welcoming and Christ-centered environment",
  "Biblical teaching and meaningful conversations",
  "Prayer and fellowship",
  "Opportunities for spiritual growth",
  "An environment for the entire family",
];

/** Foundational ministry areas. The names are also the checkboxes on the interest form. */
export const ministryAreas = [
  { name: "Praise & Worship", text: "Vocalists, musicians and individuals with a heart for leading others into worship." },
  { name: "Prayer & Intercession", text: "Individuals with a heart for prayer, intercession and covering the ministry spiritually." },
  { name: "1:16 Kids", text: "Individuals passionate about teaching children the Word of God and helping establish a strong spiritual foundation for the next generation." },
  { name: "Media & Creative Arts", text: "Photography, videography, graphic design, social media, sound, livestreaming and other creative areas." },
  { name: "Hospitality & Connections", text: "Welcoming guests, building relationships, assisting with gatherings and creating a welcoming environment." },
  { name: "1:16 Impact — Outreach & Evangelism", text: "Individuals passionate about reaching the lost, serving the community and demonstrating the love of Christ." },
  { name: "Administration & Operations", text: "Individuals gifted in organization, communication, planning, coordination and behind-the-scenes ministry support." },
  { name: "Events & Logistics", text: "Assisting with event planning, gathering preparation, setup, breakdown and ministry logistics." },
  { name: "Discipleship & Christian Education", text: "Individuals with a heart for biblical teaching, spiritual development and helping others grow in their relationship with Christ." },
  { name: "Wherever I’m Needed", text: "For individuals who have a willingness to serve but are still discovering their gifts or where they fit within the ministry." },
];

export const visionPartners = [
  { name: "Volunteer", text: "Assist with community outreach, special events and foundational projects without committing to an ongoing ministry team." },
  { name: "Partner", text: "Collaborate with us as an individual, business, church, ministry or community organization." },
  { name: "Give", text: "Financially support the establishment and development of 1:16 Church." },
  { name: "Spread the Word", text: "Help us reach others by sharing the ministry, inviting people to gatherings and connecting us with community resources." },
];

/**
 * "From Foundation to Fruition". Set `done: true` as each is reached, and add a
 * `note` to share progress or a current need under it.
 */
export const buildingToward: { goal: string; done?: boolean; note?: string }[] = [
  { goal: "Establishing a permanent place of worship" },
  { goal: "Developing foundational ministry teams" },
  { goal: "Expanding community outreach" },
  { goal: "Developing children’s and family ministry" },
  { goal: "Creating discipleship opportunities" },
  { goal: "Building community and kingdom partnerships" },
  { goal: "Obtaining ministry equipment and resources" },
];

export const impactAreas = [
  { name: "Street Outreach & Evangelism", text: "Going into the community to share the Gospel, pray with individuals, offer encouragement and connect with those who may not otherwise enter a church." },
  { name: "Community Assistance", text: "Developing initiatives that help address practical needs such as clothing, food, hygiene products and other essential resources." },
  { name: "Children & Families", text: "Creating outreach opportunities that support, encourage and serve children and families within our community." },
  { name: "Community Partnerships", text: "Building relationships with local businesses, organizations, churches and community leaders to collectively address community needs." },
  { name: "Prayer & Encouragement", text: "Providing opportunities for community prayer, spiritual encouragement and sharing the hope found in Jesus Christ." },
];

export const beTheImpact = [
  { name: "Volunteer", text: "Participate in outreach events, community service projects, donation distributions and other initiatives." },
  { name: "Donate Items", text: "Support specific outreach initiatives by donating requested items and essential supplies." },
  { name: "Partner With Us", text: "Collaborate with 1:16 Impact as a business, organization, church, ministry or community leader." },
  { name: "Give", text: "Financially support our outreach efforts and help provide resources for individuals and families in need." },
];

/**
 * Measurable impact. Leave a number empty and that tile stays hidden; when all
 * are empty the page says the numbers will be shared as the work grows.
 */
export const impactNumbers = [
  { label: "Families served", value: "" },
  { label: "Items distributed", value: "" },
  { label: "Outreach initiatives completed", value: "" },
  { label: "Volunteers", value: "" },
];

/** What The Highway carries. `live` ones are already being published. */
export const highwayFeatures = [
  { name: "Monday Manna", text: "A little spiritual nourishment to start your week.", live: true },
  { name: "Let’s Talk Holiness", text: "", live: false },
  { name: "Friday Heart Check", text: "", live: false },
  { name: "Bible study resources", text: "", live: false },
  { name: "Podcast", text: "Conversations beyond the gathering.", live: true },
  { name: "Recorded teachings", text: "", live: false },
];

export const resourceKinds = [
  "Bible study guides",
  "Scripture reading plans",
  "Devotionals",
  "Prayer guides",
  "Fasting guides",
  "Spiritual reflection worksheets",
  "Children’s Bible study resources",
  "Discipleship materials",
];

export const givingFunds = [
  { name: "Tithes & Offerings", text: "Support the ongoing operations, ministry development and needs of 1:16 Church." },
  { name: "1:16 Foundation", text: "Support the foundational stages of establishing 1:16 Church, including securing a permanent place of worship, obtaining ministry equipment and resources, and developing ministry programs." },
  { name: "1:16 Impact", text: "Support our community outreach and evangelism initiatives, helping us meet practical needs and demonstrate the love of Christ throughout our community." },
  { name: "Special Giving", text: "Support designated ministry projects, special initiatives and specific needs as they arise." },
];

export const scoopUpdates = [
  "Upcoming Bible studies",
  "Worship and prayer gatherings",
  "Ministry announcements",
  "Special events",
  "Community outreach opportunities",
  "Foundational milestones",
  "Important ministry updates",
];
