import FooterBasic from '@/components/sections/footer/FooterBasic';
import NavbarDropdown from '@/components/ui/NavbarDropdown';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Home",
    "href": "hero"
  },
  {
    "name": "About",
    "href": "about"
  },
  {
    "name": "Services",
    "href": "services"
  },
  {
    "name": "Why Us",
    "href": "why-us"
  },
  {
    "name": "Testimonials",
    "href": "testimonials"
  },
  {
    "name": "Contact",
    "href": "contact"
  },
  {
    "name": "Hero",
    "href": "#hero"
  }
];

  return (
    <StyleProvider buttonVariant="default" siteBackground="noise" heroBackground="cornerGlow">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarDropdown
      ctaButton={{
        text: "Get Free Quote",
        href: "#contact",
      }}
      logo="Brand"
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterBasic
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "443-716-6718",
              href: "tel:443-716-6718",
            },
            {
              label: "Annapolis, MD",
              href: "#",
            },
          ],
        },
      ]}
      leftText="© 2024 ER Landscaping. All rights reserved."
      rightText="Professional Landscaping Services"
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
