export interface ProductCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  imagePath: string;
  imageAlt: string;
  featured?: boolean;
}

export const productCategories: ProductCategory[] = [
  {
    id: "gaming-pcs-laptops",
    index: "01",
    title: "Gaming PCs & Laptops",
    subtitle: "High-refresh systems & custom builds",
    description:
      "Explore systems for gaming, high-refresh experiences and everyday performance. Tell us the games and budget you have in mind.",
    highlights: ["Custom desktop rigs", "Gaming laptops", "Balanced thermals & graphics"],
    imagePath: "/images/categories/gaming.jpg",
    imageAlt:
      "Matte-black gaming desktop tower and gaming laptop arranged on a dark slate desk",
    featured: true,
  },
  {
    id: "desktop-computers",
    index: "02",
    title: "Desktop Computers",
    subtitle: "Home, office & study systems",
    description:
      "Desktop setups for home, office, study and day-to-day productivity, configured around your desk space and workload.",
    highlights: ["Home & study PCs", "Office workstations", "Display & peripheral bundles"],
    imagePath: "/images/categories/desktops.jpg",
    imageAlt:
      "Minimalist matte-black desktop monitor, compact tower, and keyboard on a dark charcoal desk",
  },
  {
    id: "laptops",
    index: "03",
    title: "Laptops",
    subtitle: "Portable systems for work & study",
    description:
      "Laptop options for students, professionals, business use and everyday computing across practical screen sizes and configurations.",
    highlights: ["Student & campus laptops", "Business notebooks", "Everyday computing"],
    imagePath: "/images/categories/laptops.jpg",
    imageAlt:
      "Anodized dark-grey aluminum laptop open on a dark slate surface under studio lighting",
  },
  {
    id: "editing-workstations",
    index: "04",
    title: "Editing & Creative Workstations",
    subtitle: "Video, design & production",
    description:
      "Discuss a setup for video editing, graphic design, content creation and demanding creative workloads with room to expand.",
    highlights: ["Video editing systems", "Design & photo setups", "Multi-core & fast storage"],
    imagePath: "/images/categories/workstations.jpg",
    imageAlt:
      "Wide studio display, compact workstation tower, and input peripherals on a dark creative desk",
    featured: true,
  },
  {
    id: "computer-accessories",
    index: "05",
    title: "Computer Accessories",
    subtitle: "Peripherals, storage & connectivity",
    description:
      "Essential peripherals and accessories for a more complete workstation—from input devices and displays to cables and storage.",
    highlights: ["Keyboards & mice", "External storage & hubs", "Monitors, audio & cables"],
    imagePath: "/images/categories/accessories.jpg",
    imageAlt:
      "Mechanical keyboard, wireless mouse, USB-C hub, and braided cables on dark slate stone",
  },
  {
    id: "used-laptops-computers",
    index: "06",
    title: "Used Laptops & Computers",
    subtitle: "Pre-owned systems by enquiry",
    description:
      "Ask about pre-owned computer options. Confirm condition, specifications and availability directly with the shop.",
    highlights: ["Pre-owned laptops", "Pre-owned desktops", "Direct condition check"],
    imagePath: "/images/categories/used-systems.jpg",
    imageAlt:
      "Clean pre-owned matte-black business laptop and compact desktop unit on a dark workbench",
  },
];
