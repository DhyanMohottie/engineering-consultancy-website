// =====================================================================
// DEMO PORTFOLIO – all 12 projects are FICTIONAL demonstration entries.
// They are NOT verified client projects. Replace with real project data
// and photographs before launch. Do not add budgets, client names,
// dates, dimensions or measurable results unless confirmed by the client.
// =====================================================================
import { img } from "./images";

export const categories = [
  "All Projects",
  "Residential Buildings",
  "Commercial Buildings",
  "Construction Supervision",
  "Water Supply Projects",
  "Drainage and Infrastructure",
  "Engineering Design and Drawings",
  "Engineering Consultancy",
] as const;

export type Project = {
  slug: string;
  n: number;
  title: string;
  category: string;
  location: string;
  description: string;
  cover: string;
  overview: string;
  scope: string[];
  activities: string[];
  gallery: string[];
  info: { label: string; value: string }[];
  related: string[];
};

const base = { status: "Demonstration project" };

export const projects: Project[] = [
  {
    slug: "modern-two-storey-residential-building",
    n: 1,
    title: "Modern Two-Storey Residential Building",
    category: "Residential Buildings",
    location: "Kandy, Sri Lanka",
    description:
      "Demonstration project showcasing building construction consultancy, project planning, and construction supervision.",
    cover: img.poolHouse(900),
    overview:
      "A sample two-storey family residence used to illustrate how consultancy support is provided from early planning through construction. This entry is fictional demonstration content.",
    scope: ["Building construction consultancy", "Project planning", "Construction supervision"],
    activities: [
      "Review of building requirements with the owner",
      "Construction planning guidance",
      "Periodic site inspections",
      "Technical clarification for the contractor",
    ],
    gallery: [img.poolHouse(1200), img.houseDusk(1200), img.frame(1200), img.siteTeam(1200)],
    info: [
      { label: "Service Area", value: "Building Construction" },
      { label: "Project Type", value: "Residential Building" },
      { label: "Status", value: base.status },
    ],
    related: ["contemporary-family-residence", "residential-building-construction-supervision", "residential-building-plan-and-drawing"],
  },
  {
    slug: "contemporary-family-residence",
    n: 2,
    title: "Contemporary Family Residence",
    category: "Residential Buildings",
    location: "Peradeniya, Sri Lanka",
    description:
      "Sample project highlighting construction quality checks, technical guidance, and building-related consultancy.",
    cover: img.houseDusk(900),
    overview:
      "A sample contemporary home illustrating quality checks and technical guidance during construction. This entry is fictional demonstration content.",
    scope: ["Construction quality checks", "Technical guidance", "Building-related consultancy"],
    activities: [
      "Quality checks on key construction stages",
      "Technical advice on building details",
      "Review of owner and contractor queries",
    ],
    gallery: [img.houseDusk(1200), img.modernHouse(1200), img.greenHouse(1200), img.rebar(1200)],
    info: [
      { label: "Service Area", value: "Engineering Consultancy" },
      { label: "Project Type", value: "Residential Building" },
      { label: "Status", value: base.status },
    ],
    related: ["modern-two-storey-residential-building", "building-renovation-and-improvement-consultancy", "residential-building-construction-supervision"],
  },
  {
    slug: "commercial-office-building",
    n: 3,
    title: "Commercial Office Building",
    category: "Commercial Buildings",
    location: "Colombo, Sri Lanka",
    description:
      "Demonstration project involving construction planning, engineering coordination, and site supervision support.",
    cover: img.towers(900),
    overview:
      "A sample commercial office development illustrating planning, coordination and supervision support. This entry is fictional demonstration content.",
    scope: ["Construction planning", "Engineering coordination", "Site supervision support"],
    activities: [
      "Planning support for construction activities",
      "Coordination of engineering requirements",
      "Site visits and progress observations",
    ],
    gallery: [img.towers(1200), img.glass(1200), img.darkBuilding(1200), img.craneUp(1200)],
    info: [
      { label: "Service Area", value: "Engineering Consultancy" },
      { label: "Project Type", value: "Commercial Building" },
      { label: "Status", value: base.status },
    ],
    related: ["multi-storey-commercial-development", "commercial-building-technical-drawings", "building-cost-estimation-and-boq-preparation"],
  },
  {
    slug: "multi-storey-commercial-development",
    n: 4,
    title: "Multi-Storey Commercial Development",
    category: "Commercial Buildings",
    location: "Kurunegala, Sri Lanka",
    description:
      "Sample project showcasing construction-related technical consultancy and quality monitoring.",
    cover: img.glass(900),
    overview:
      "A sample multi-storey commercial building illustrating technical consultancy and quality monitoring. This entry is fictional demonstration content.",
    scope: ["Construction-related technical consultancy", "Quality monitoring"],
    activities: [
      "Technical consultancy on construction methods",
      "Quality monitoring during construction",
      "Reporting observations to the project team",
    ],
    gallery: [img.glass(1200), img.apartments(1200), img.scaffoldCranes(1200), img.parking(1200)],
    info: [
      { label: "Service Area", value: "Building Construction" },
      { label: "Project Type", value: "Commercial Building" },
      { label: "Status", value: base.status },
    ],
    related: ["commercial-office-building", "commercial-building-technical-drawings", "building-renovation-and-improvement-consultancy"],
  },
  {
    slug: "residential-building-construction-supervision",
    n: 5,
    title: "Residential Building Construction Supervision",
    category: "Construction Supervision",
    location: "Gampola, Sri Lanka",
    description:
      "Demonstration of construction supervision, progress monitoring, and building quality checks.",
    cover: img.rebar(900),
    overview:
      "A sample supervision engagement showing how site inspection and progress monitoring support quality. This entry is fictional demonstration content.",
    scope: ["Construction supervision", "Progress monitoring", "Building quality checks"],
    activities: [
      "Scheduled site inspections",
      "Monitoring of progress against project requirements",
      "Checks on workmanship and materials",
    ],
    gallery: [img.rebar(1200), img.siteTeam(1200), img.frame(1200), img.whiteHouse(1200)],
    info: [
      { label: "Service Area", value: "Building Construction" },
      { label: "Project Type", value: "Residential Building" },
      { label: "Status", value: base.status },
    ],
    related: ["modern-two-storey-residential-building", "building-renovation-and-improvement-consultancy", "contemporary-family-residence"],
  },
  {
    slug: "building-cost-estimation-and-boq-preparation",
    n: 6,
    title: "Building Cost Estimation and BOQ Preparation",
    category: "Engineering Consultancy",
    location: "Kandy, Sri Lanka",
    description:
      "Sample consultancy project involving quantity calculations, cost estimates, and construction budgeting.",
    cover: img.estimate(900),
    overview:
      "A sample estimation project illustrating quantity calculation and budgeting support. This entry is fictional demonstration content.",
    scope: ["Quantity calculations", "Cost estimates", "Construction budgeting"],
    activities: [
      "Preparation of Bills of Quantities from drawings",
      "Material quantity calculations",
      "Cost estimate preparation for budgeting",
    ],
    gallery: [img.estimate(1200), img.drawingDesk(1200), img.blueprint(1200)],
    info: [
      { label: "Service Area", value: "Estimation and BOQs" },
      { label: "Project Type", value: "Residential Building" },
      { label: "Status", value: base.status },
    ],
    related: ["residential-building-plan-and-drawing", "commercial-building-technical-drawings", "modern-two-storey-residential-building"],
  },
  {
    slug: "community-water-supply-pipeline-project",
    n: 7,
    title: "Community Water Supply Pipeline Project",
    category: "Water Supply Projects",
    location: "Matale, Sri Lanka",
    description:
      "Demonstration project involving pipeline work consultancy, quantity estimation, and technical project support.",
    cover: img.pipes(900),
    overview:
      "A sample community pipeline project illustrating consultancy, quantity estimation and technical support. This entry is fictional demonstration content.",
    scope: ["Pipeline work consultancy", "Quantity estimation", "Technical project support"],
    activities: [
      "Consultancy on pipeline works",
      "Preparation of quantity estimates",
      "Technical support during the project",
    ],
    gallery: [img.pipes(1200), img.excavation(1200), img.siteTeam(1200)],
    info: [
      { label: "Service Area", value: "Water Supply and Drainage" },
      { label: "Project Type", value: "Water Supply Project" },
      { label: "Status", value: base.status },
    ],
    related: ["water-distribution-network-improvement", "drainage-improvement-project", "building-cost-estimation-and-boq-preparation"],
  },
  {
    slug: "water-distribution-network-improvement",
    n: 8,
    title: "Water Distribution Network Improvement",
    category: "Water Supply Projects",
    location: "Nuwara Eliya, Sri Lanka",
    description:
      "Sample infrastructure consultancy project focused on water supply pipeline planning and quantity estimates.",
    cover: img.excavation(900),
    overview:
      "A sample network improvement project illustrating pipeline planning and quantity estimates. This entry is fictional demonstration content.",
    scope: ["Water supply pipeline planning", "Quantity estimates"],
    activities: [
      "Planning support for pipeline improvements",
      "Quantity estimates for planned works",
      "Technical recommendations to the project team",
    ],
    gallery: [img.excavation(1200), img.pipes(1200), img.rebar(1200)],
    info: [
      { label: "Service Area", value: "Water Supply and Drainage" },
      { label: "Project Type", value: "Water Supply Project" },
      { label: "Status", value: base.status },
    ],
    related: ["community-water-supply-pipeline-project", "drainage-improvement-project", "building-cost-estimation-and-boq-preparation"],
  },
  {
    slug: "drainage-improvement-project",
    n: 9,
    title: "Drainage Improvement Project",
    category: "Drainage and Infrastructure",
    location: "Kegalle, Sri Lanka",
    description:
      "Demonstration project highlighting drainage-related technical consultancy and construction support.",
    cover: img.excavation(900),
    overview:
      "A sample drainage project illustrating technical consultancy and construction support. This entry is fictional demonstration content.",
    scope: ["Drainage-related technical consultancy", "Construction support"],
    activities: [
      "Technical consultancy on drainage works",
      "Support during construction activities",
      "Recommendations to improve site drainage",
    ],
    gallery: [img.excavation(1200), img.pipes(1200), img.parking(1200)],
    info: [
      { label: "Service Area", value: "Water Supply and Drainage" },
      { label: "Project Type", value: "Drainage Project" },
      { label: "Status", value: base.status },
    ],
    related: ["community-water-supply-pipeline-project", "water-distribution-network-improvement", "building-renovation-and-improvement-consultancy"],
  },
  {
    slug: "residential-building-plan-and-drawing",
    n: 10,
    title: "Residential Building Plan and Drawing",
    category: "Engineering Design and Drawings",
    location: "Kandy, Sri Lanka",
    description:
      "Sample project featuring building drawing preparation and AutoCAD-based design coordination.",
    cover: img.drawingDesk(900),
    overview:
      "A sample drawing project illustrating plan preparation and AutoCAD-based design coordination. This entry is fictional demonstration content.",
    scope: ["Building drawing preparation", "AutoCAD-based design coordination"],
    activities: [
      "Preparation of building plan drawings",
      "Coordination of design requirements",
      "Drawing revisions following client feedback",
    ],
    gallery: [img.drawingDesk(1200), img.blueprint(1200), img.villa(1200)],
    info: [
      { label: "Service Area", value: "Design and Plan Drawing" },
      { label: "Project Type", value: "Residential Building" },
      { label: "Status", value: base.status },
    ],
    related: ["commercial-building-technical-drawings", "building-cost-estimation-and-boq-preparation", "modern-two-storey-residential-building"],
  },
  {
    slug: "commercial-building-technical-drawings",
    n: 11,
    title: "Commercial Building Technical Drawings",
    category: "Engineering Design and Drawings",
    location: "Colombo, Sri Lanka",
    description:
      "Demonstration of technical drawing preparation and engineering design coordination.",
    cover: img.blueprint(900),
    overview:
      "A sample commercial drawing project illustrating technical drawing preparation and design coordination. This entry is fictional demonstration content.",
    scope: ["Technical drawing preparation", "Engineering design coordination"],
    activities: [
      "Preparation of technical drawings",
      "Coordination between design requirements",
      "Revisions and drawing updates",
    ],
    gallery: [img.blueprint(1200), img.drawingDesk(1200), img.towers(1200)],
    info: [
      { label: "Service Area", value: "Design and Plan Drawing" },
      { label: "Project Type", value: "Commercial Building" },
      { label: "Status", value: base.status },
    ],
    related: ["residential-building-plan-and-drawing", "commercial-office-building", "multi-storey-commercial-development"],
  },
  {
    slug: "building-renovation-and-improvement-consultancy",
    n: 12,
    title: "Building Renovation and Improvement Consultancy",
    category: "Construction Supervision",
    location: "Kurunegala, Sri Lanka",
    description:
      "Sample consultancy project involving construction assessment, technical advice, and quality-focused supervision.",
    cover: img.renovation(900),
    overview:
      "A sample renovation project illustrating assessment, technical advice and supervision. This entry is fictional demonstration content.",
    scope: ["Construction assessment", "Technical advice", "Quality-focused supervision"],
    activities: [
      "Assessment of the existing building",
      "Technical advice on improvement works",
      "Supervision of renovation activities",
    ],
    gallery: [img.renovation(1200), img.frame(1200), img.rebar(1200), img.whiteHouse(1200)],
    info: [
      { label: "Service Area", value: "Building Construction" },
      { label: "Project Type", value: "Renovation Project" },
      { label: "Status", value: base.status },
    ],
    related: ["residential-building-construction-supervision", "contemporary-family-residence", "drainage-improvement-project"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = [0, 2, 4, 6, 9, 5].map((i) => projects[i]);
