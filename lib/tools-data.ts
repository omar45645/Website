import type { ToolLogoName } from "@/components/ui/tool-logo";

export type ToolCategory =
  | "Communication"
  | "Project Management"
  | "Estimating"
  | "Finance"
  | "Documents";

export type ProgramStatus = "live" | "in_development" | "coming_soon";

export interface Tool {
  name: string;
  description: string;
  url: string;
  logo: ToolLogoName;
  category: ToolCategory;
}

export interface Program {
  name: string;
  description: string;
  status: ProgramStatus;
  url: string;
  icon: string;
}

export const tools: Tool[] = [
  {
    name: "Gmail",
    description: "Email ingestion, builder communication & labeling system",
    url: "https://mail.google.com",
    logo: "gmail",
    category: "Communication",
  },
  {
    name: "Monday.com",
    description: "Primary Work OS — all boards, automation & data libraries",
    url: "https://monday.com",
    logo: "monday",
    category: "Project Management",
  },
  {
    name: "Google Sheets",
    description: "Scheduling export & master job schedule from builder portals",
    url: "https://sheets.google.com",
    logo: "sheets",
    category: "Documents",
  },
  {
    name: "Google Drive",
    description: "File storage — plans, JDS PDFs, PTs & POs",
    url: "https://drive.google.com",
    logo: "drive",
    category: "Documents",
  },
  {
    name: "Microsoft Excel",
    description: "Data transfer bridge: Google Sheets → Excel → Monday import",
    url: "#",
    logo: "excel",
    category: "Documents",
  },
];

export const programs: Program[] = [];

export const toolCategories: ToolCategory[] = [
  "Communication",
  "Project Management",
  "Estimating",
  "Finance",
  "Documents",
];
