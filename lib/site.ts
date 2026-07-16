export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.united-enterprises.example";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/process", label: "Process & Quality" },
  { href: "/export", label: "Export & Markets" },
  { href: "/contact", label: "Contact" },
] as const;
