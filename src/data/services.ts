export type ServiceIconName =
  | "wrench"
  | "cpu"
  | "terminal"
  | "camera"
  | "network"
  | "laptop";

export interface ServiceItemData {
  id: string;
  title: string;
  categoryLabel: string;
  description: string;
  icon: ServiceIconName;
}

export const services: ServiceItemData[] = [
  {
    id: "laptop-desktop-service",
    title: "Laptop & Desktop Service",
    categoryLabel: "Diagnostics & Repair",
    description:
      "Diagnosis, troubleshooting and repair enquiries for laptops and desktop computers experiencing hardware or stability issues.",
    icon: "wrench",
  },
  {
    id: "hardware-upgrades",
    title: "Hardware Upgrades",
    categoryLabel: "Memory, Storage & Parts",
    description:
      "Discuss compatible upgrades and performance improvements—such as SSDs, memory expansion and component replacements.",
    icon: "cpu",
  },
  {
    id: "software-support",
    title: "Software Support",
    categoryLabel: "OS & System Setup",
    description:
      "Operating-system installation, driver setup and software troubleshooting enquiries tailored to your device and workflow.",
    icon: "terminal",
  },
  {
    id: "cctv-installation",
    title: "CCTV Installation",
    categoryLabel: "Security Systems",
    description:
      "CCTV and security camera installation enquiries for homes, shops and workplaces in and around Kanniyakumari.",
    icon: "camera",
  },
  {
    id: "networking-setup",
    title: "Networking & Setup",
    categoryLabel: "Connectivity",
    description:
      "Basic networking, Wi-Fi router configuration, device setup and peripheral connectivity enquiries, subject to requirement.",
    icon: "network",
  },
  {
    id: "used-computer-assistance",
    title: "Used Computer Assistance",
    categoryLabel: "Pre-Owned Guidance",
    description:
      "Enquiries about pre-owned systems, checking current availability, physical condition and specifications directly with the shop.",
    icon: "laptop",
  },
];

export interface TrustPillar {
  id: string;
  index: string;
  title: string;
  description: string;
}

export const trustPillars: TrustPillar[] = [
  {
    id: "direct-communication",
    index: "01",
    title: "Direct communication",
    description:
      "Speak directly with the shop by phone or WhatsApp—no automated ticket queues or middlemen when you need clear answers.",
  },
  {
    id: "matched-to-use",
    index: "02",
    title: "Matched to your actual use",
    description:
      "Guidance on choosing a desktop, laptop or workstation for study, office work, editing or gaming without unnecessary extras.",
  },
  {
    id: "sales-and-service",
    index: "03",
    title: "Sales & service in one place",
    description:
      "From new systems, accessories and pre-owned options to upgrades, troubleshooting and CCTV installation under one roof.",
  },
  {
    id: "local-support",
    index: "04",
    title: "Local presence in Monday Market",
    description:
      "Accessible local support in Monday Market, Kanniyakumari—easy to reach when you want to inspect options or discuss a repair.",
  },
];

export interface NavLinkItem {
  label: string;
  href: string;
}

export const navLinks: NavLinkItem[] = [
  { label: "Home", href: "#top" },
  { label: "Categories", href: "#categories" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
