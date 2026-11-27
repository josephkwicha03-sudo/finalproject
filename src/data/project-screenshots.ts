// Screenshots of the software projects in public/images/projects. Captions are derived from the file names;
// edit them to match the real project titles.
export type ProjectScreenshot = {
  src: string;
  caption: string;
};

export const PROJECT_SCREENSHOTS: readonly ProjectScreenshot[] = [
  { src: "/images/projects/asset_verification.png", caption: "Asset verification" },
  { src: "/images/projects/banking_platform.jpg", caption: "Banking platform" },
  { src: "/images/projects/clinic-networking.jpg", caption: "Clinic networking" },
  { src: "/images/projects/clinical-trial.png", caption: "Clinical trial" },
  { src: "/images/projects/cooperative_mp.jpg", caption: "Cooperative marketplace" },
  { src: "/images/projects/corporate_website_cp.jpg", caption: "Corporate website" },
  { src: "/images/projects/customer_inquiry_classification.png", caption: "Customer inquiry classification" },
  { src: "/images/projects/field_employee_attendance.png", caption: "Field employee attendance" },
  { src: "/images/projects/logistics.jpg", caption: "Logistics" },
  { src: "/images/projects/market_intel.jpg", caption: "Market intelligence" },
  { src: "/images/projects/pm_portal.png", caption: "PM portal" },
  { src: "/images/projects/wellness-marketplace.png", caption: "Wellness marketplace" },
];
