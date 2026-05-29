import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-tertiary text-on-tertiary border-t border-tertiary-container w-full" id="contact">
      {/* Upper Sitemap Area */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg py-xxl px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
        {/* Brand Information */}
        <div className="md:col-span-1 flex flex-col gap-md">
          <div className="flex items-center gap-sm">
            <img src="/logo.png" alt="SKM Technologies Logo" className="h-8 w-auto object-contain brightness-0 invert" />
            <span className="font-sans text-title-lg font-bold text-on-tertiary tracking-tight">
              SKM Technologies
            </span>
          </div>
          <p className="font-sans text-body-md text-on-tertiary-container leading-relaxed">
            Providing industrial precision, automated water controllers, and robust surveillance frameworks designed for operational continuity.
          </p>
          {/* Quick Contact Icons */}
          <div className="flex gap-sm mt-sm">
            <a
              href="mailto:info@skmtech.in"
              className="text-on-tertiary-container hover:text-on-tertiary transition-micro flex items-center justify-center p-xs border border-on-tertiary-container/20 rounded hover:border-on-tertiary"
              aria-label="Email support"
            >
              <span className="material-symbols-outlined text-[20px]">mail</span>
            </a>
            <a
              href="tel:+919667875484"
              className="text-on-tertiary-container hover:text-on-tertiary transition-micro flex items-center justify-center p-xs border border-on-tertiary-container/20 rounded hover:border-on-tertiary"
              aria-label="Call support"
            >
              <span className="material-symbols-outlined text-[20px]">call</span>
            </a>
            <Link
              href="/contact"
              className="text-on-tertiary-container hover:text-on-tertiary transition-micro flex items-center justify-center p-xs border border-on-tertiary-container/20 rounded hover:border-on-tertiary"
              aria-label="View location"
            >
              <span className="material-symbols-outlined text-[20px]">location_on</span>
            </Link>
          </div>
        </div>

        {/* Dynamic Link Grids */}
        <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-lg">
          {/* Menu Links */}
          <div className="flex flex-col gap-sm">
            <h5 className="font-sans text-label-md text-on-tertiary uppercase tracking-wider mb-xs border-b border-on-tertiary-container/20 pb-xs">
              Sitemap
            </h5>
            <Link href="/" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              Home
            </Link>
            <Link href="/products" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              Our Products
            </Link>
            <Link href="/about" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              About Us
            </Link>
            <Link href="/faq" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              Technical FAQ
            </Link>
            <Link href="/contact" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              Contact
            </Link>
          </div>

          {/* Solutions Category Links */}
          <div className="flex flex-col gap-sm">
            <h5 className="font-sans text-label-md text-on-tertiary uppercase tracking-wider mb-xs border-b border-on-tertiary-container/20 pb-xs">
              Systems
            </h5>
            <Link href="/products#water-automation" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              Water Controllers
            </Link>
            <Link href="/products#water-automation" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              Ultrasonic Sensors
            </Link>
            <Link href="/products#security-systems" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              CCTV Surveillance
            </Link>
            <Link href="/products#security-systems" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              Biometric Access
            </Link>
          </div>

          {/* Legal Compliance and details */}
          <div className="flex flex-col gap-sm col-span-2 md:col-span-1">
            <h5 className="font-sans text-label-md text-on-tertiary uppercase tracking-wider mb-xs border-b border-on-tertiary-container/20 pb-xs">
              Compliance
            </h5>
            <Link href="#" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              Privacy Policy
            </Link>
            <Link href="#" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              Terms of Service
            </Link>
            <Link href="#" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              Quality Assurance
            </Link>
            <Link href="#" className="font-sans text-body-md text-on-tertiary-container hover:text-on-tertiary transition-micro">
              ISO Compliance
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Footer Area */}
      <div className="border-t border-tertiary-container py-md px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto flex flex-col md:flex-row justify-between items-center gap-sm text-center md:text-left">
        <span className="font-sans text-body-md text-on-tertiary-container">
          © {new Date().getFullYear()} SKM Technologies. All rights reserved. New Delhi, India.
        </span>
        <span className="font-sans text-label-md text-on-tertiary-container tracking-wider uppercase">
          Industrial Engineering Excellence
        </span>
      </div>
    </footer>
  );
}
