// DEMO CONTENT – service descriptions are sample wording; replace/edit as required.
import { img } from "./images";

export type Service = {
  slug: string;
  number: string;
  title: string;
  icon: string;
  short: string;
  image: string;
  imageAlt: string;
  highlights: string[]; // first 3 used on cards
  deliverables: string[];
  overview: string;
  cta: string;
  inquiryValue: string; // matches inquiry dropdown
};

export const services: Service[] = [
  {
    slug: "engineering-consultancy",
    number: "01",
    title: "Engineering Consultancy",
    icon: "compass",
    short:
      "Professional engineering advice and consultancy support to help clients plan, coordinate, and manage construction-related activities.",
    image: img.blueprint(1200),
    imageAlt: "Civil engineer reviewing construction plans",
    highlights: [
      "Technical Advice",
      "Engineering Guidance",
      "Construction Planning",
      "Design Coordination",
      "Project Technical Support",
      "Construction-Related Recommendations",
    ],
    deliverables: [
      "Written or verbal technical advice on your construction requirements",
      "Review of available plans and project information",
      "Construction planning guidance and sequencing recommendations",
      "Coordination support between design and construction needs",
      "Practical recommendations to help you make informed decisions",
    ],
    overview:
      "Whether you are planning a first home or a larger development, early engineering advice helps avoid costly mistakes. We review your requirements, explain the technical considerations in plain language, and provide practical recommendations drawn from decades of site experience.",
    cta: "Request Engineering Consultancy",
    inquiryValue: "Engineering Consultancy",
  },
  {
    slug: "building-construction",
    number: "02",
    title: "Building Construction",
    icon: "hardhat",
    short:
      "Construction-related consultancy and supervision support focused on building quality, project requirements, and construction standards.",
    image: img.siteTeam(1200),
    imageAlt: "Construction site inspection and supervision",
    highlights: [
      "Construction Supervision",
      "Construction Estimates",
      "Building Quality Checks",
      "Site Inspection",
      "Construction Progress Monitoring",
      "Project Support",
    ],
    deliverables: [
      "Site visits and inspections according to the agreed scope",
      "Quality checks on key construction activities",
      "Progress monitoring against the agreed project requirements",
      "Technical clarification for contractors and owners",
      "Construction estimates to support budgeting",
    ],
    overview:
      "Good supervision protects both your investment and the finished quality of the building. We provide independent, practical construction consultancy and supervision support so that work on site follows the project requirements and accepted construction practice.",
    cta: "Request Building Consultancy",
    inquiryValue: "Building Construction",
  },
  {
    slug: "water-supply-and-drainage",
    number: "03",
    title: "Water Supply & Drainage",
    icon: "droplets",
    short:
      "Professional consultancy and project support for water supply pipelines, drainage works, and associated construction activities.",
    image: img.pipes(1200),
    imageAlt: "Pipework and water supply infrastructure",
    highlights: [
      "Water Supply Pipeline Works",
      "Drainage-Related Consultancy",
      "Quantity Estimates",
      "Pipeline Project Support",
      "Technical Recommendations",
      "Infrastructure-Related Assistance",
    ],
    deliverables: [
      "Consultancy on pipeline and drainage works",
      "Quantity estimates for materials and works",
      "Technical recommendations to support project decisions",
      "Support for planning and monitoring infrastructure activities",
      "Assistance with infrastructure-related project requirements",
    ],
    overview:
      "Water supply and drainage projects demand careful planning and accurate quantities. We support communities, developers and contractors with practical consultancy for pipeline works, drainage improvements and the construction activities that accompany them.",
    cta: "Discuss Your Infrastructure Project",
    inquiryValue: "Water Supply and Drainage",
  },
  {
    slug: "estimation-and-boqs",
    number: "04",
    title: "Estimation & BOQs",
    icon: "calculator",
    short:
      "Professional construction cost estimation and quantity calculation services to support effective construction budgeting and planning.",
    image: img.estimate(1200),
    imageAlt: "Cost estimation documents and drawings",
    highlights: [
      "Bills of Quantities (BOQs)",
      "Construction Cost Estimates",
      "Material Quantity Calculations",
      "Labour and Construction Cost Estimates",
      "Project Quotations",
      "Budget Planning Support",
    ],
    deliverables: [
      "Bills of Quantities prepared from your drawings",
      "Material quantity calculations",
      "Itemised construction cost estimates",
      "Labour and construction cost considerations",
      "Support for comparing contractor quotations and planning your budget",
    ],
    overview:
      "A clear estimate lets you plan with confidence. Using your drawings and project requirements, we prepare structured quantity calculations and cost estimates so you understand the likely scope of cost before construction begins.",
    cta: "Request a Cost Estimate",
    inquiryValue: "Estimation and BOQs",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
