import Link from "next/link";
import Accordion from "@/components/Accordion";

export default function Home() {
  const categories = [
    {
      title: "Water Automation",
      desc: "Fully automated pumping and distribution logic controllers.",
      icon: "waves",
      badge: "Automation",
    },
    {
      title: "Water Monitoring",
      desc: "Telemetry and level sensing for reservoir management.",
      icon: "speed",
      badge: "Sensing",
    },
    {
      title: "Security Systems",
      desc: "Closed-circuit television and perimeter breach detection.",
      icon: "security",
      badge: "Surveillance",
    },
    {
      title: "Access Control",
      desc: "Biometric and RFID entry management protocols.",
      icon: "vpn_key",
      badge: "Control",
    },
    {
      title: "Communication Systems",
      desc: "Intercom and networked communication infrastructure.",
      icon: "router",
      badge: "Network",
    },
    {
      title: "Safety Solutions",
      desc: "Fire detection, alarms, and emergency response triggers.",
      icon: "health_and_safety",
      badge: "Safety",
    },
  ];

  const values = [
    { label: "Reliable Products", icon: "verified_user" },
    { label: "Quality Manufacturing", icon: "precision_manufacturing" },
    { label: "Pro Installation", icon: "build" },
    { label: "Tech Expertise", icon: "psychology" },
    { label: "Prompt Support", icon: "quick_reference_all" },
    { label: "Affordable Pricing", icon: "payments" },
    { label: "Customer Trust", icon: "groups" },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative bg-surface-container-low border-b border-outline-variant overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-40"></div>
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-xxl md:py-[80px] grid grid-cols-1 lg:grid-cols-2 gap-xl items-center relative z-10">
          <div className="flex flex-col gap-md">
            <div className="inline-flex items-center gap-xs bg-surface-container-high px-sm py-xs rounded w-max border border-outline-variant">
              <span className="material-symbols-outlined text-primary text-sm fill">verified</span>
              <span className="font-sans text-label-md text-primary font-semibold tracking-wider uppercase">
                Industrial Grade Solutions
              </span>
            </div>
            <h1 className="font-sans text-display-lg text-primary tracking-tight font-bold leading-tight">
              SKM Technologies
            </h1>
            <p className="font-sans text-body-lg text-on-surface-variant max-w-[600px] leading-relaxed">
              Providing Reliable Water Automation, Security Surveillance and Access Control Solutions for Homes, Apartments, Commercial Buildings and Industries.
            </p>
            <div className="flex flex-wrap gap-md mt-sm">
              <Link
                href="/products"
                className="bg-primary text-on-primary font-sans text-label-md px-xl py-sm rounded hover:bg-primary-container transition-micro uppercase tracking-wider shadow-sm flex items-center gap-xs"
              >
                View Products
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
              <Link
                href="/contact"
                className="bg-transparent text-primary border border-primary font-sans text-label-md px-xl py-sm rounded hover:bg-primary-fixed hover:border-primary-container transition-micro uppercase tracking-wider"
              >
                Contact Us
              </Link>
            </div>
          </div>
          <div className="relative mt-xl lg:mt-0 flex justify-center">
            <div className="absolute -inset-4 bg-primary/5 border border-primary/10 rounded-lg transform rotate-2"></div>
            <img
              alt="Industrial engineering team discussing plans in a modern manufacturing facility with blueprint aesthetics."
              className="relative w-full max-w-[560px] h-auto object-cover rounded shadow-md border border-outline-variant transition-micro hover:scale-[1.01]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRZICADB2HuRrFn1JwOzOBOSPiJBQz3N-HTGoAEm-K9Y0D_y_8OnuXJM_24TBcKUr6Up_NXGcfwvHZaHNg1UR3oBvzOWKlPaXpoPviobuKuVNeqTsKiREKsVcZCIK86HnHU5-okK9Gn1CiH_ZIZ9j5DV1F1rvoyosjtt6aypO8-zAleGMIHaDB9l_6isC5VnfTfmDUUKSYyL8VaS5FxH9zyZHF6tD1o5gNtlmAEhEEBAhvOL_0oNIQbQ3PANZ3cx8FKBcr2QhQ6CHK"
            />
          </div>
        </div>
      </section>

      {/* About Summary Section */}
      <section className="py-xxl md:py-[80px] bg-surface border-b border-outline-variant" id="about">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-xl">
          <div className="lg:col-span-5 flex flex-col justify-center gap-sm">
            <span className="font-sans text-label-md text-primary font-semibold tracking-wider uppercase">
              Who We Are
            </span>
            <h2 className="font-sans text-headline-lg text-primary font-semibold leading-tight">
              Engineering Reliable Solutions Since Years
            </h2>
            <div className="h-1 w-16 bg-primary rounded my-xs"></div>
            <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
              At SKM Technologies, we specialize in delivering robust automation and security frameworks designed for operational continuity. Our technical expertise spans across precision water control systems and high-definition surveillance infrastructure.
            </p>
            <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
              We adhere to strict engineering standards to ensure that every installation, whether for residential complexes or large-scale industrial facilities, performs with uncompromising reliability. Our commitment is to structural integrity and functional utility.
            </p>
            <Link
              href="/about"
              className="mt-sm text-primary hover:text-primary-container font-sans text-label-md uppercase tracking-wider flex items-center gap-xs font-semibold"
            >
              Learn More About Our Legacy <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-md">
            <div className="bg-surface-container-lowest p-lg border border-outline-variant rounded flex flex-col gap-sm hover:border-primary transition-micro group">
              <span className="material-symbols-outlined text-headline-lg text-primary group-hover:scale-110 transition-micro">water_drop</span>
              <h3 className="font-sans text-title-lg text-on-surface font-semibold">Water Controllers</h3>
              <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">Automated management systems for consistent supply and overflow prevention.</p>
            </div>
            <div className="bg-surface-container-lowest p-lg border border-outline-variant rounded flex flex-col gap-sm hover:border-primary transition-micro group">
              <span className="material-symbols-outlined text-headline-lg text-primary group-hover:scale-110 transition-micro">videocam</span>
              <h3 className="font-sans text-title-lg text-on-surface font-semibold">CCTV Infrastructure</h3>
              <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">High-fidelity surveillance networks for comprehensive perimeter and internal security.</p>
            </div>
            <div className="bg-surface-container-lowest p-lg border border-outline-variant rounded flex flex-col gap-sm hover:border-primary transition-micro group">
              <span className="material-symbols-outlined text-headline-lg text-primary group-hover:scale-110 transition-micro">engineering</span>
              <h3 className="font-sans text-title-lg text-on-surface font-semibold">Precision Installation</h3>
              <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">Rigorous deployment protocols adhering to technical schematics and CAD drawings.</p>
            </div>
            <div className="bg-surface-container-lowest p-lg border border-outline-variant rounded flex flex-col gap-sm hover:border-primary transition-micro group">
              <span className="material-symbols-outlined text-headline-lg text-primary group-hover:scale-110 transition-micro">support_agent</span>
              <h3 className="font-sans text-title-lg text-on-surface font-semibold">Technical Support</h3>
              <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">Dedicated maintenance and diagnostic services for uninterrupted operations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="py-xxl md:py-[80px] bg-surface-container-low border-b border-outline-variant blueprint-bg" id="products">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-xl flex flex-col gap-xs">
            <span className="font-sans text-label-md text-primary font-semibold tracking-wider uppercase">
              Portfolio
            </span>
            <h2 className="font-sans text-headline-lg text-primary font-semibold">
              Product Categories
            </h2>
            <p className="font-sans text-body-lg text-on-surface-variant max-w-[700px] mx-auto leading-relaxed">
              Engineered systems for automation, monitoring, and security designed for demanding infrastructure.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                className="bg-surface-container-lowest border border-outline-variant rounded p-lg hover:border-primary hover:shadow-md transition-micro group flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-md">
                    <div className="w-12 h-12 bg-primary-fixed rounded flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-micro">
                      <span className="material-symbols-outlined text-primary group-hover:text-on-primary group-hover:scale-110 transition-micro">
                        {cat.icon}
                      </span>
                    </div>
                    <span className="bg-surface-container text-on-surface-variant px-xs py-1 rounded font-sans text-label-md uppercase tracking-wider border border-outline-variant text-[10px]">
                      {cat.badge}
                    </span>
                  </div>
                  <h3 className="font-sans text-title-lg text-on-surface font-semibold mb-xs">{cat.title}</h3>
                  <p className="font-sans text-body-md text-on-surface-variant leading-relaxed mb-md border-b border-surface-container-highest pb-md">
                    {cat.desc}
                  </p>
                </div>
                <Link
                  href={`/products#${cat.title.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                  className="font-sans text-label-md text-primary flex items-center gap-xs uppercase tracking-wider font-semibold group-hover:underline"
                >
                  Explore Systems <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner With Us (Value Metric Grid) */}
      <section className="py-xxl md:py-[80px] bg-primary text-on-primary border-b border-outline-variant relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 2px, transparent 0)", backgroundSize: "24px 24px" }}></div>
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <div className="text-center mb-xl flex flex-col gap-xs">
            <span className="font-sans text-label-md text-primary-fixed-dim font-semibold tracking-wider uppercase">
              Our Core Assets
            </span>
            <h2 className="font-sans text-headline-lg text-on-primary font-semibold">
              Why Partner With Us
            </h2>
            <p className="font-sans text-body-lg text-primary-fixed-dim max-w-[700px] mx-auto leading-relaxed">
              Decades of experience and engineering rigor that drive operational excellence.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-lg">
            {values.map((v, idx) => (
              <div key={idx} className="flex flex-col items-center text-center gap-sm bg-white/5 p-md border border-white/10 rounded transition-micro hover:bg-white/10 select-none">
                <span className="material-symbols-outlined text-[36px] text-primary-fixed-dim">
                  {v.icon}
                </span>
                <h4 className="font-sans text-body-md text-on-primary font-medium tracking-tight">
                  {v.label}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services and Audit Section */}
      <section className="py-xxl md:py-[80px] bg-surface border-b border-outline-variant" id="services">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-xl">
          <div className="flex flex-col gap-md justify-between">
            <div className="flex flex-col gap-xs">
              <span className="font-sans text-label-md text-primary font-semibold tracking-wider uppercase">
                Expertise
              </span>
              <h2 className="font-sans text-headline-lg text-primary font-semibold">
                Our Lifecycle Services
              </h2>
              <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed mb-lg">
                Comprehensive lifecycle support from conceptual CAD schematics to scheduling preventative technical audits.
              </p>
            </div>
            <div className="flex flex-col gap-lg">
              <div className="bg-surface-container p-lg border border-outline-variant rounded flex gap-md items-start transition-micro hover:border-primary">
                <span className="material-symbols-outlined text-primary text-headline-md mt-xs">construction</span>
                <div>
                  <h4 className="font-sans text-title-lg text-on-surface font-semibold mb-xs">Installation Services</h4>
                  <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                    Systematic deployment of hardware and configuration of software controllers, adhering to site-specific blueprints and safety regulations.
                  </p>
                </div>
              </div>
              <div className="bg-surface-container p-lg border border-outline-variant rounded flex gap-md items-start transition-micro hover:border-primary">
                <span className="material-symbols-outlined text-primary text-headline-md mt-xs">engineering</span>
                <div>
                  <h4 className="font-sans text-title-lg text-on-surface font-semibold mb-xs">Maintenance Services</h4>
                  <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                    Scheduled diagnostics, preventative maintenance, and rapid-response troubleshooting to minimize system downtime and ensure continuous operation.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-high border border-outline-variant rounded p-lg flex flex-col justify-center items-center text-center gap-md">
            <img
              alt="Technical support team calibrating equipment in an industrial setting."
              className="w-full h-64 object-cover rounded border border-outline-variant shadow-sm"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAr-w2CFfkWEmgtzHRrktUcWqSLO_xtOYnQ8_dxdgYxsNBwTk2COySaPdtmO9b-Nl13A81bezZXiyBHJPzuuioLnC1LUSGwmnmts0dCgG22cPenFYMqS5TnS3zPtpVn1KVunvWdQWJS4wGEYdtW6sWvOsZRLN6L0K6n7h5wVmbS1rLSvJR70uQWqFgj5o0dTLLmY6NB9b_bOsI4lmfYG9E2t9TtGWkEgBP-p-2MjXzcJ0fb-YLHwqzj5RQ735twHKKYslzNym5EFS1Y"
            />
            <h3 className="font-sans text-title-lg text-on-surface font-semibold">Need Technical Assistance?</h3>
            <p className="font-sans text-body-md text-on-surface-variant max-w-[400px]">
              Our certified system engineers are on standby for detailed site audits and immediate fault resolution.
            </p>
            <Link
              href="/contact"
              className="bg-primary text-on-primary font-sans text-label-md px-lg py-sm rounded hover:bg-primary-container transition-micro uppercase tracking-wider w-full md:w-auto text-center"
            >
              Request Service Call
            </Link>
          </div>
        </div>
      </section>

      {/* Preview FAQ Section */}
      <section className="py-xxl md:py-[80px] bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop max-w-3xl flex flex-col gap-lg">
          <div className="text-center flex flex-col gap-xs">
            <span className="font-sans text-label-md text-primary font-semibold tracking-wider uppercase">
              Help Desk
            </span>
            <h2 className="font-sans text-headline-lg text-primary font-semibold">
              Technical FAQ Preview
            </h2>
            <p className="font-sans text-body-lg text-on-surface-variant max-w-[600px] mx-auto">
              Answers regarding our water logic systems and hardware operational thresholds.
            </p>
          </div>
          <div className="flex flex-col gap-sm">
            <Accordion title="How do your water controllers handle MCD supply fluctuations?">
              Our controllers utilize logic gates that monitor line pressure and availability. They automatically engage pumps only when optimal MCD supply pressure is detected, preventing dry runs and optimizing energy usage.
            </Accordion>
            <Accordion title="What mechanism prevents tank overflow?">
              We employ multi-point liquid level sensors (conductivity or ultrasonic) that interface directly with the pump contactor. Upon reaching the predefined &apos;High&apos; setpoint, the circuit is broken, immediately ceasing water flow.
            </Accordion>
            <Accordion title="Can CCTV systems integrate with existing networks?">
              Yes, our IP-based surveillance solutions utilize standard ONVIF protocols, allowing seamless integration into existing VMS (Video Management Systems) and TCP/IP network infrastructures.
            </Accordion>
          </div>
          <div className="text-center mt-sm">
            <Link
              href="/faq"
              className="inline-flex items-center gap-xs font-sans text-label-md text-primary hover:text-primary-container font-semibold uppercase tracking-wider"
            >
              Browse Complete Knowledge Base <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
