import Accordion from "@/components/Accordion";
import Link from "next/link";

export default function FAQ() {
  const faqCategories = [
    {
      id: "water-automation",
      title: "Water Automation Systems",
      icon: "water_drop",
      items: [
        {
          q: "How does the MCD supply management integrate with legacy reservoirs?",
          a: "Our control units utilize standardized Modbus RTU/TCP protocols, allowing direct integration with existing PLC structures typical in municipal legacy systems. Installation requires minimal structural modification, typically utilizing existing sensor ports.",
        },
        {
          q: "What is the failsafe mechanism for overflow prevention?",
          a: "The system employs a dual-redundancy approach. A primary ultrasonic level sensor dictates normal operational logic. Should this fail or logic stall, an independent mechanical float switch acts as a hardwired interrupt, severing power to the intake pumps instantly.",
        },
        {
          q: "Can the pumping logic be overridden manually during emergency shutdowns?",
          a: "Yes, all our pump controllers are fitted with a physical hardware bypass switch on the front panel door. Toggling this key-locked switch routes power directly around the solid-state controller, allowing pure manual relay overrides.",
        },
      ],
    },
    {
      id: "security-systems",
      title: "Security & Network Integration",
      icon: "security",
      items: [
        {
          q: "Do the surveillance nodes require a dedicated subnet?",
          a: "While not strictly required, we mandate placing surveillance hardware on a segmented VLAN for operational security and bandwidth allocation. The nodes support IEEE 802.1X port-based network access control for environments utilizing corporate domains.",
        },
        {
          q: "What protocols are supported for network video recorders?",
          a: "Our cameras are fully compliant with ONVIF Profile S, G, and T. They support RTSP streaming, H.265 high-efficiency video coding, and direct secure ingestion into standard enterprise VMS like Milestone or Genetec.",
        },
      ],
    },
    {
      id: "maintenance",
      title: "Maintenance Protocols",
      icon: "build",
      items: [
        {
          q: "What is the standard SLA for critical component failure?",
          a: "Tier 1 structural or logic failures dictating total system halt carry a 4-hour on-site response SLA within urban operational zones. Diagnostics and module hot-swapping are typically completed within an 8-hour window from the initial telemetry alert.",
        },
        {
          q: "How are firmware security updates distributed to control nodes?",
          a: "For internet-connected telemetry setups, critical patches can be scheduled for over-the-air (OTA) updates via our secure encrypted channel during offline hours. For air-gapped locations, updates are loaded locally by certified engineers during routine checks.",
        },
      ],
    },
  ];

  return (
    <div className="flex-grow pt-[40px] pb-xxl px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto w-full flex flex-col gap-xl">
      {/* Hero Header */}
      <header className="max-w-3xl flex flex-col gap-xs">
        <span className="font-sans text-label-md text-primary font-semibold tracking-wider uppercase">
          Knowledge Base
        </span>
        <h1 className="font-sans text-display-lg text-primary tracking-tight font-bold">
          Technical Knowledge Base
        </h1>
        <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
          Comprehensive documentation and answers concerning implementation, operational thresholds, and structural maintenance of SKM Technologies infrastructure.
        </p>
      </header>

      {/* FAQ Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl relative">
        {/* Sticky Side Navigation */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-[120px] p-md border-l-2 border-outline-variant flex flex-col gap-sm">
            <h3 className="font-sans text-label-md text-on-surface-variant mb-xs uppercase tracking-wider font-semibold">
              Categories
            </h3>
            <ul className="flex flex-col gap-xs font-sans text-body-md text-primary font-medium select-none">
              {faqCategories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#${cat.id}`}
                    className="hover:text-primary-container hover:underline transition-micro block py-[4px]"
                  >
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* FAQ Accordions Content */}
        <div className="lg:col-span-9 flex flex-col gap-xl">
          {faqCategories.map((cat) => (
            <section key={cat.id} id={cat.id} className="scroll-mt-28 flex flex-col gap-lg">
              <div className="border-b border-outline-variant pb-xs flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary text-[24px]">
                  {cat.icon}
                </span>
                <h2 className="font-sans text-title-lg text-primary font-semibold">
                  {cat.title}
                </h2>
              </div>
              <div className="flex flex-col gap-sm">
                {cat.items.map((item, idx) => (
                  <Accordion key={idx} title={item.q}>
                    {item.a}
                  </Accordion>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Bento Grid Call To Actions */}
      <section className="mt-xxl pt-xl border-t border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <div className="bg-surface-container-high border border-outline-variant rounded p-xl flex flex-col justify-between gap-md transition-micro hover:border-primary">
            <div className="flex flex-col gap-sm">
              <span className="material-symbols-outlined text-primary text-headline-lg select-none">support_agent</span>
              <h3 className="font-sans text-headline-md text-on-surface font-semibold">Direct Technical Support</h3>
              <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                Escalate unresolved telemetry anomalies or logic controller faults directly to our senior engineering desk. Requires active SLA token.
              </p>
            </div>
            <Link
              href="/contact"
              className="self-start bg-primary text-on-primary font-sans text-label-md px-lg py-sm rounded transition-micro hover:bg-primary-container uppercase tracking-wider shadow-sm select-none"
            >
              Open Support Ticket
            </Link>
          </div>
          
          <div className="bg-surface-container-low border border-outline-variant rounded p-xl flex flex-col justify-between gap-md transition-micro hover:border-primary">
            <div className="flex flex-col gap-sm">
              <span className="material-symbols-outlined text-primary text-headline-lg select-none">library_books</span>
              <h3 className="font-sans text-headline-md text-on-surface font-semibold">Documentation Portal</h3>
              <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                Access developer API schemas, Modbus register maps, physical CAD files, and step-by-step controller manual documents.
              </p>
            </div>
            <Link
              href="/contact"
              className="self-start border border-primary text-primary bg-transparent font-sans text-label-md px-lg py-sm rounded transition-micro hover:bg-primary-fixed uppercase tracking-wider select-none"
            >
              Request Access
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
