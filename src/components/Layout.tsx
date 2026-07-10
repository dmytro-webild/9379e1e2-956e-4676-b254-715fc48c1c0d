import FooterMinimal from '@/components/sections/footer/FooterMinimal';
import NavbarFloatingLogo from '@/components/ui/NavbarFloatingLogo';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Instagram, Facebook, Image as LucideImage } from "lucide-react";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
    { name: "Collections", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "FAQ", href: "#faq" },
    { name: "Inquire", href: "#contact" }
  ];

  return (
    <StyleProvider buttonVariant="bounce" siteBackground="floatingGradient" heroBackground="cornerGlow">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarFloatingLogo
          logo="Stay & Story"
          logoImageSrc="http://img.b2bpic.net/free-photo/sign-that-says-imagine_1122-947.jpg"
          ctaButton={{ text: "Inquire Now", href: "#contact" }}
          navItems={navItems}
        />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterMinimal
          brand="Stay & Story"
          copyright="© 2024 Stay & Story. All rights reserved."
          socialLinks={[
            { icon: "Instagram", href: "#" },
            { icon: "Facebook", href: "#" },
            { icon: "Image", href: "#" }
          ]}
        />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}