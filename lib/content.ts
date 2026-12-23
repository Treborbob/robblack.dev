import { versionFor } from "./version";

export type ChangeKind =
  | "added"
  | "changed"
  | "deprecated"
  | "removed"
  | "fixed"
  | "note";

export interface Change {
  kind: ChangeKind;
  text: string;
}

export interface Release {
  version: string;
  /** Human-readable date, e.g. "January 2026" or "2000 to 2016". */
  date: string;
  org: string;
  role: string;
  /** Machine-readable start for the <time> element. */
  dateTime: string;
  changes: Change[];
  /** Side ventures sit on a branch in the commit graph. */
  branch?: boolean;
}

/** Who a build was for. Work is the day job; personal is evenings and weekends. */
export type ProjectOrigin = "work" | "personal";

export interface Project {
  name: string;
  label: string;
  description: string;
  /** What it replaced, shown with the changelog's "Removed" tag. */
  removed?: string;
  stack: string[];
  origin: ProjectOrigin;
  /** Public source, where there is any. Work builds are private. */
  repo?: string;
  /** Public address, for builds anyone can visit. */
  url?: string;
  /** App icon under public/, for builds that have one. */
  icon?: string;
}

export interface FocusArea {
  title: string;
  description: string;
}

export interface DependencyGroup {
  name: string;
  packages: string[];
  /** Retired packages, shown struck through. Still fond of them. */
  deprecated?: boolean;
}

export const person = {
  name: "Rob Black",
  role: "Senior Developer",
  location: "Ipswich, Suffolk, UK",
  email: "rob@robblack.co.uk",
  github: "https://github.com/treborbob",
  githubLabel: "github.com/treborbob",
  linkedin: "https://www.linkedin.com/in/rob-black-developer/",
  linkedinLabel: "linkedin.com/in/rob-black-developer",
  currentOrg: "Paramount Visas",
  currentRole: "Business Systems Engineer",
};

export const intro = {
  headline: ["Shipping since 1999.", "Still on the latest version."],
  body: [
    "I'm a senior developer. I build the systems a business runs on, and the tooling and pipelines that get them shipped.",
    "Most of my career has come down to the same job: find the slow, manual or error-prone parts of a team's work, and fix them.",
    "These days AI models write most of the code, working to my briefs. I design the systems, set the standards and decide what merges. I also put time into how the models themselves behave: testing them on real work, running some of the smaller ones locally, and having agents check each other. After {years} years I have a fair idea of what good looks like, and of what will cause trouble later.",
  ],
};

export const focusAreas: FocusArea[] = [
  {
    title: "Developer experience",
    description:
      "Linting, CI, release pipelines and quality gates, set up so that problems show up early and releases are routine.",
  },
  {
    title: "Business systems and automation",
    description:
      "Replacing spreadsheets, copy and paste and disconnected tools with systems that people are happy to use.",
  },
  {
    title: "Mentoring",
    description:
      "Code review, help with the awkward bugs, and passing on what I've learned, some of it the hard way.",
  },
  {
    title: "AI-assisted delivery",
    description:
      "Several models, clear briefs and fixed constraints, with proper review before anything merges.",
  },
];

export const releases: Release[] = [
  {
    version: versionFor(2026, 1),
    date: "January 2026",
    dateTime: "2026-01",
    org: "Paramount Visas",
    role: "Business Systems Engineer",
    changes: [
      {
        kind: "changed",
        text: "Moved from a games studio to building internal systems, in a regulated environment where things have to be reliable and traceable.",
      },
      {
        kind: "changed",
        text: "How the code gets written. AI models draft it against a brief, fixed constraints and a shared design system. Separate agents and CI check it, I review it, and I write what they can't.",
      },
      {
        kind: "added",
        text: "Waypoint, Vault, Crew and a rebuilt paramountvisas.com. See recent builds above.",
      },
      {
        kind: "added",
        text: "Automation for the repetitive admin and double entry.",
      },
      {
        kind: "added",
        text: "Shared CI, a versioned design system and some MCP tooling, so every app is built, tested and released the same way.",
      },
      {
        kind: "fixed",
        text: "Inconsistent data, tooling and documentation across CRM, document management, task tracking and comms platforms.",
      },
      {
        kind: "note",
        text: "Also the in-house IT department, laptops included.",
      },
    ],
  },
  {
    version: versionFor(2022, 3),
    date: "March 2022",
    dateTime: "2022-03",
    org: "Switch Studios",
    role: "Senior Developer",
    changes: [
      {
        kind: "added",
        text: "GitHub Copilot rolled out across the studio, with integration guides and working practices most of the team still use.",
      },
      {
        kind: "added",
        text: "Static analysis, automation and quality gates across the studio's pipelines.",
      },
      {
        kind: "changed",
        text: "Became the studio's senior technical advisor, working between leadership, development and QA, and representing the technical side at management meetings and conferences.",
      },
      {
        kind: "added",
        text: "Weekly developer sessions, plus mentoring through code review, workflow improvements and new standards.",
      },
    ],
  },
  {
    version: versionFor(2018, 7),
    date: "July 2018",
    dateTime: "2018-07",
    org: "Switch Studios",
    role: "Client Developer",
    changes: [
      {
        kind: "added",
        text: "HTML5 casino table games for Microgaming, in TypeScript and PixiJS: roulette, blackjack, baccarat, sic bo and their many variants, tuned for constrained mobile hardware.",
      },
      {
        kind: "changed",
        text: "Core engine architecture, planned with the technical architect and carried across the development and QA teams.",
      },
      {
        kind: "added",
        text: "Mentoring for L1 developers, and regular code review.",
      },
      {
        kind: "changed",
        text: "Progress, problems and timeline changes reported to stakeholders in plain English.",
      },
      {
        kind: "note",
        text: "Regulatory compliance reviews on every release.",
      },
    ],
  },
  {
    version: versionFor(2018, 5),
    date: "May 2018",
    dateTime: "2018-05",
    org: "FLOvate Solutions",
    role: "Lead Web Developer",
    changes: [
      {
        kind: "changed",
        text: "A short leadership role over web projects and technical delivery. Think of it as a hotfix branch.",
      },
    ],
  },
  {
    version: versionFor(2016, 9),
    date: "September 2016",
    dateTime: "2016-09",
    org: "Wheatley",
    role: "Developer",
    changes: [
      {
        kind: "added",
        text: ".NET systems for gas, electricity and water utilities: smart meter management, workforce tools and backend integrations.",
      },
      {
        kind: "added",
        text: "Continuous integration and delivery with unit and automated UI tests, inside an ISO 27001-certified company. First proper taste of a tightly regulated industry.",
      },
      {
        kind: "fixed",
        text: "Reported bugs reproduced and isolated with the support team before a work item was raised.",
      },
    ],
  },
  {
    version: versionFor(2014, 7),
    date: "July 2014",
    dateTime: "2014-07",
    org: "2DEVS",
    branch: true,
    role: "Co-founder, evenings and weekends",
    changes: [
      {
        kind: "added",
        text: "A two-person freelance studio with a friend on design and frontend and me on everything behind it, run around the day job.",
      },
      {
        kind: "added",
        text: "Bespoke sites and systems for a dozen small businesses, an Umbraco build, a nopCommerce shop, and the 2015 Student Gems rebuild, maintained into 2018.",
      },
      {
        kind: "added",
        text: "A prototype intranet and CRM for a visa consultancy. The owner passed on it. Ten years later, see v26.01.0.",
      },
      {
        kind: "removed",
        text: "2DEVS itself, dissolved in June 2025 after eleven years.",
      },
    ],
  },
  {
    version: versionFor(2013, 1),
    date: "January 2013",
    dateTime: "2013-01",
    org: "kwiboo",
    role: "Developer",
    changes: [
      {
        kind: "added",
        text: "Distributed systems for a large online pharmacy, plus work for Sony, Mitsubishi Electric, Sega and Xchanging. Eighty percent development, twenty percent keeping it all running.",
      },
      {
        kind: "added",
        text: "Zero-downtime deploys to live systems, with immediate rollback on failure.",
      },
      {
        kind: "added",
        text: "KnockoutJS and MVVM, SignalR, Windows services, message queues, AngularJS, Web API, single-page apps, PhoneGap, Sass and LESS. Roughly everything, roughly at once.",
      },
      {
        kind: "changed",
        text: "Client specifications broken down into costs and timelines, then delivered to them.",
      },
      {
        kind: "deprecated",
        text: "jQuery, in favour of Knockout and then Angular. Still fond of it.",
      },
      {
        kind: "note",
        text: "Microsoft Certified Solutions Developer, Web Applications, 2014. Renewed twice. Microsoft has since retired it.",
      },
    ],
  },
  {
    version: versionFor(2010, 10),
    date: "October 2010",
    dateTime: "2010-10",
    org: "Rade Digital",
    role: "Senior Web Developer",
    changes: [
      {
        kind: "changed",
        text: "Rolled back to Rade, in a more senior role.",
      },
      {
        kind: "added",
        text: "HTML5, CSS3 and responsive design, championed across client e-commerce sites while IE7 was still on the support list.",
      },
      {
        kind: "added",
        text: "QA testing, source control and bug tracking as standard practice. The first process I ever introduced to a team.",
      },
      {
        kind: "added",
        text: "Git. Just started using it, according to my 2012 CV.",
      },
      {
        kind: "fixed",
        text: "A locked-down core platform, by reshaping its pages with jQuery and AJAX after they had rendered. Not elegant, but it worked.",
      },
      {
        kind: "fixed",
        text: "Christmas peak load for e-commerce clients, with load testing and a lot of profiling.",
      },
      {
        kind: "removed",
        text: "Internet Explorer 6 support.",
      },
    ],
  },
  {
    version: versionFor(2009, 10),
    date: "October 2009",
    dateTime: "2009-10",
    org: "Student Gems",
    role: "Technical Manager",
    changes: [
      {
        kind: "changed",
        text: "From their long-time freelancer to head of everything technical, after the company took angel investment.",
      },
      {
        kind: "added",
        text: "Servers, email, firewall, hosting, contractors and all new development.",
      },
      {
        kind: "added",
        text: "A content-managed bulk email system on HTML and plain-text templates with a dynamic SQL merge. A mail merge, built by hand.",
      },
      {
        kind: "changed",
        text: "Classic ASP forms rebuilt as jQuery and AJAX wizards with remote geocoding. Most of the rest rewritten in valid XHTML and CSS. Tables were for data again.",
      },
    ],
  },
  {
    version: versionFor(2006, 9),
    date: "September 2006",
    dateTime: "2006-09",
    org: "Rade New Media",
    role: "Web Developer",
    changes: [
      {
        kind: "added",
        text: "E-commerce sites on the RadeTrade platform for Multiyork, Rapid Electronics, Hawkin's Bazaar and the World Land Trust, among others. PSD in, working shop out.",
      },
      {
        kind: "added",
        text: "Payment gateways: SagePay, PayPal, WorldPay and Protx. Fulfilment and CRM integrations with Maginus and Khaos Control.",
      },
      {
        kind: "changed",
        text: "More ASP.NET, co-writing an intranet for the largest e-commerce customer.",
      },
      {
        kind: "note",
        text: "Two Arcaysis customers followed me out of the door as freelance clients. I took it as a good sign.",
      },
    ],
  },
  {
    version: versionFor(2004, 4),
    date: "April 2004",
    dateTime: "2004-04",
    org: "Arcaysis",
    role: "Developer",
    changes: [
      {
        kind: "added",
        text: "Core work on a content management and e-commerce engine that was mostly SQL: stored procedures, triggers, transactions and metadata, running shops doing thousands of orders a day.",
      },
      {
        kind: "changed",
        text: "Learned relational design and database performance properly, in T-SQL, on live shops.",
      },
      {
        kind: "note",
        text: "Contracted out to Rade New Media in 2006 to teach their team the system. Ended up staying.",
      },
      {
        kind: "note",
        text: "Also trading on the side as RB Web Developments: around thirty small sites, forum setups, online stores and, according to the services page, vinyl-to-CD transfers.",
      },
    ],
  },
  {
    version: versionFor(2003, 10),
    date: "October 2003",
    dateTime: "2003-10",
    org: "2Cs",
    role: "Web Developer",
    changes: [
      {
        kind: "added",
        text: "Dozens of dynamic sites in Classic ASP, SQL and early ASP.NET, in a team of three developers and six designers. Accessibility guidelines on most of them.",
      },
    ],
  },
  {
    version: versionFor(2003, 7),
    date: "July 2003",
    dateTime: "2003-07",
    org: "DKNI",
    role: "Software Developer",
    changes: [
      {
        kind: "added",
        text: "Access front-ends on SQL Server, and VBA that imported spreadsheets, converted them to CSV and FTP'd them elsewhere. Linked servers and distributed transactions included.",
      },
      {
        kind: "note",
        text: "Short stint. The company was acquired the following year.",
      },
    ],
  },
  {
    version: versionFor(2002, 2),
    date: "February 2002",
    dateTime: "2002-02",
    org: "AfterTwelve.com",
    branch: true,
    role: "Between jobs, on my own network",
    changes: [
      {
        kind: "changed",
        text: "A year and a half back on the Sale Computer Systems sites full time (see v99.08.0), with AfterTwelve getting most of the attention.",
      },
      {
        kind: "added",
        text: "A dating site built from scratch: bespoke CMS, membership system and card payments through a real merchant account.",
      },
      {
        kind: "note",
        text: "It got real traction. Closed in 2004. Not a code issue.",
      },
    ],
  },
  {
    version: versionFor(2001, 10),
    date: "October 2001",
    dateTime: "2001-10",
    org: "NHS Direct",
    role: "Web Developer",
    changes: [
      {
        kind: "changed",
        text: "A static HTML site converted to dynamic ASP with SQL Server behind it.",
      },
      {
        kind: "added",
        text: "W3C accessibility standards, followed at all times. The NHS insisted, and it stuck.",
      },
    ],
  },
  {
    version: versionFor(2000, 10),
    date: "October 2000",
    dateTime: "2000-10",
    org: "Mirago",
    role: "Web Developer",
    changes: [
      {
        kind: "added",
        text: "The only full-time web developer on a very busy UK search engine.",
      },
      {
        kind: "changed",
        text: "Junior web developer to web developer in week three.",
      },
      {
        kind: "changed",
        text: "The entire site, from PerlScript to VBScript. It made sense at the time.",
      },
      {
        kind: "added",
        text: "Hardware and software rollouts alongside the sysadmins when the site needed it.",
      },
      {
        kind: "note",
        text: "First job title with the words web developer in it.",
      },
    ],
  },
  {
    version: versionFor(1999, 8),
    date: "August 1999",
    dateTime: "1999-08",
    org: "Sale Computer Systems",
    branch: true,
    role: "Co-founder and developer",
    changes: [
      {
        kind: "added",
        text: "An early e-commerce site for computer peripherals and a PC build service, through a company I set up with family. Taking card payments online meant persuading a bank first.",
      },
      {
        kind: "changed",
        text: "Andover TownCentral, commercialised. Same forum, now with adverts.",
      },
      {
        kind: "added",
        text: "A small content network: TeenScene for teenagers, NappyRash for new parents, AfterTwelve for dating, with our own banner ad platform running across all of them.",
      },
      {
        kind: "added",
        text: "TastyTones: ringtones, polyphonics and logos for the Nokia 3310 generation. It made money. The syndication partner made more.",
      },
      {
        kind: "note",
        text: "Dissolved in 2003. All of it Classic ASP on one Windows box. I still have the IIS logs.",
      },
    ],
  },
  {
    version: "98.x.0-alpha",
    date: "1998",
    dateTime: "1998",
    org: "Andover TownCentral",
    role: "Pre-release",
    changes: [
      {
        kind: "added",
        text: "A community site for my home town, built while working through Sams Teach Yourself ASP in 21 Days, then Active Server Pages Unleashed. ASP 2 and Access 97.",
      },
      {
        kind: "added",
        text: "Forum, chat, classifieds, local news, restaurants, churches, pet rescue, recipes, and a high-score table for Pac-Man, Space Invaders and Snake.",
      },
      {
        kind: "note",
        text: "Initial commit. No tests.",
      },
    ],
  },
];

export const projectOrigins: Record<ProjectOrigin, string> = {
  work: person.currentOrg,
  personal: "Side project",
};

export const projects: Project[] = [
  {
    name: "Waypoint",
    label: "Internal work-management platform",
    origin: "work",
    description:
      "Where the team manages leads, enquiries, jobs and clients, with boards, reminders and reporting. It's the system of record for the business.",
    removed:
      "Trello, the tracking spreadsheets, and a lot of chasing people for updates.",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind 4",
      "Prisma",
      "PostgreSQL",
      "Vercel",
    ],
  },
  {
    name: "Vault",
    label: "Applicant and document operations",
    origin: "work",
    description:
      "Applicant records and documents in one place. Applicants can send files without creating an account, staff do less retyping, and the data protection rules are part of the system.",
    removed: "A mix of shared folders, web forms and spreadsheets.",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind 4",
      "Prisma",
      "PostgreSQL",
      "Vercel",
    ],
  },
  {
    name: "Crew",
    label: "Staff leave and absence",
    origin: "work",
    description:
      "Leave requests, approvals, balances and a shared team calendar. The newest of the three internal apps. Records are added to, never overwritten, so there is always a history to check.",
    removed: "The leave spreadsheets, and a shared calendar kept up by hand.",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind 4",
      "Prisma",
      "PostgreSQL",
      "Vercel",
    ],
  },
  {
    name: "paramountvisas.com",
    label: "Public website rebuild",
    origin: "work",
    url: "https://www.paramountvisas.com",
    description:
      "The company website, rebuilt from scratch. Articles and pages live in the same repo as the code, and go through the same review and release process.",
    stack: ["Next.js 16", "TypeScript", "Tailwind 4", "Resend", "Vercel"],
  },
  {
    name: "Platform and tooling",
    label: "Shared CI, design system, AI tooling",
    origin: "work",
    description:
      "What the apps share: CI, preview environments, end-to-end tests, automated releases and one design system. There is also some MCP tooling, which gives AI assistants limited access to business systems. The company's terms, policies and privacy notices are managed the same way, with every change reviewed and every published version kept.",
    stack: [
      "GitHub Actions",
      "Playwright",
      "semantic-release",
      "Tailwind 4",
      "MCP",
    ],
  },
  {
    name: "AI workbench",
    label: "Local models and agent tooling",
    origin: "personal",
    description:
      "Small tools I've built to get more out of AI models, and to find out where they fall down. One runs private documents through a model on my own machine, so the files themselves never leave it. I chose that model by testing on 333 receipts: the faster one came back empty on nine of them. Another lets separate coding agents claim work and record decisions, so they don't trip over each other. A third looks at how I've been working each week, suggests changes, and checks whether the last ones helped.",
    stack: ["MCP", "Ollama", "Node", "SQLite", "Python", "Claude Code"],
  },
  {
    name: "Rota",
    label: "Household chore planner",
    origin: "personal",
    repo: "https://github.com/Treborbob/rota",
    icon: "/builds/rota.png",
    description:
      "A private chore rota for two people and one house. It balances work by estimated minutes instead of the number of jobs, gives the same plan for the same inputs, and says why each job landed where it did. Repeat jobs are scheduled from when they were last done, so finishing late doesn't build a backlog. The planning logic has no database or React in it, and the rules are written up. No points, streaks or leaderboard.",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Prisma 7",
      "Neon",
      "Better Auth",
      "PWA",
    ],
  },
  {
    name: "Gainsayer",
    label: "macOS menu bar volume control",
    origin: "personal",
    repo: "https://github.com/Treborbob/gainsayer",
    icon: "/builds/gainsayer.png",
    description:
      "A volume slider, keyboard keys and mute for the outputs macOS won't adjust, such as HDMI and optical. It uses Core Audio process taps and a private aggregate device, so there is no driver to install or remove. It only steps in when the current output has no volume control of its own, and if it crashes the sound carries on at its normal level. I built it for my own desk, and it won't be growing into an audio suite.",
    stack: ["Swift 6", "SwiftUI", "AppKit", "Core Audio", "Swift Testing"],
  },
];

export const dependencies: DependencyGroup[] = [
  {
    name: "developer-experience",
    packages: [
      "tooling-architecture",
      "workflow-automation",
      "vscode-extensions",
      "feedback-loops",
      "ai-assisted-delivery",
      "agent-workflows",
      "local-models",
      "mcp",
    ],
  },
  {
    name: "ci-cd",
    packages: [
      "pipeline-design",
      "github-actions",
      "semantic-versioning",
      "build-and-deploy",
      "sonarqube",
      "quality-gates",
    ],
  },
  {
    name: "engineering",
    packages: [
      "typescript",
      "react",
      "nextjs",
      "node",
      "postgresql",
      "csharp",
      "dotnet",
      "pixijs",
      "gsap",
      "sql",
      "web-performance",
    ],
  },
  {
    name: "quality",
    packages: [
      "static-analysis",
      "performance-profiling",
      "automated-testing",
      "playwright",
    ],
  },
  {
    name: "deprecated",
    packages: [
      "classic-asp",
      "vbscript",
      "access-97",
      "snitz-forums-2000",
      "cdonts",
      "jquery",
      "knockoutjs",
      "ie6",
    ],
    deprecated: true,
  },
];

export const contributing = [
  {
    title: "What I do",
    points: [
      "Take repetitive admin off people's hands",
      "Get data and paperwork to a state people can trust",
      "Turn what the business asks for into something that will still be running in three years",
    ],
  },
  {
    title: "How I approach change",
    points: [
      "Work out how it could be done, then say what it will cost",
      "Small, low-risk improvements over big rewrites",
      "Systems that are simple to run and easy to understand",
    ],
  },
  {
    title: "How I use AI",
    points: [
      "Work out the problem and write the brief before any code",
      "Have one agent build and another review, then review it myself",
      "Test models and prompts on real work, and keep what helps",
      "Write it by hand when that's the better option",
    ],
  },
];

export const openTo = [
  "Developer experience and tooling",
  "Technical mentoring",
  "AI-assisted development",
  "Internal platforms and business systems",
  "Technical strategy and delivery",
];
