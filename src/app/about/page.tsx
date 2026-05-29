import Link from "next/link";

export default function About() {
  const legacyItems = [
    {
      title: "Precision Focus",
      desc: "Every component is engineered with meticulous attention to detail and rigorous compliance checks.",
      icon: "precision_manufacturing",
    },
    {
      title: "Tested Durability",
      desc: "Comprehensive QA processes ensure our water and security systems withstand high industrial wear and tear.",
      icon: "verified",
    },
    {
      title: "Established Legacy",
      desc: "Years of proven reliability and solid partnerships in mission-critical residential and B2B deployments.",
      icon: "history",
    },
  ];

  return (
    <div className="flex-grow pt-[40px] pb-xxl px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto w-full flex flex-col gap-xl">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-xl items-center">
        <div className="flex flex-col gap-md">
          <span className="font-sans text-label-md text-primary font-semibold tracking-wider uppercase">
            Our Mission
          </span>
          <h1 className="font-sans text-display-lg text-primary tracking-tight font-bold leading-tight">
            Engineering Reliability.
          </h1>
          <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
            At SKM Technologies, we design and manufacture industrial-grade smart infrastructure. Our focus is on precision engineering that ensures operational continuity in the most demanding environments.
          </p>
        </div>
        <div className="relative h-64 md:h-[320px] rounded-lg overflow-hidden border border-outline-variant select-none shadow-sm">
          <img
            alt="Industrial engineering workshop showing technical precision calibrators and machinery"
            className="w-full h-full object-cover opacity-90 transition-micro hover:scale-[1.01]"
            src="https://lh3.googleusercontent.com/aida/ADBb0ug4IsfZdT7op80GLJzJ8SEqjeZcs004ZuHHm1PRtJtZV0rweBkcsmGdWAX0rRf8pMf9p5f9RJUdh3Kz1E6mmwLQ9vU44qe6bmgimJ1TvS1ij8Lt9vRr4KBgZM-btxv5XhXyk6DkrJ6ZJRc5o8OVMjCNyM0ydGW3Tq5TaykfN2JNdD1yiN2NAGjwf1K-lAXl-D11G-SoWXW46iEa3Ke1ZPnf9oYZvdFxP0DZ4TtJdI5NkVKylUZTIum487Qn"
          />
        </div>
      </section>

      {/* Our Heritage section */}
      <section className="bg-surface-container-low border border-outline-variant p-lg md:p-xl rounded-lg">
        <div className="mb-xl max-w-2xl flex flex-col gap-xs">
          <span className="font-sans text-label-md text-primary tracking-wider uppercase font-semibold">
            Our Heritage
          </span>
          <h2 className="font-sans text-headline-lg text-primary font-semibold">
            Decades of Smart Infrastructure.
          </h2>
          <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
            Built on a foundation of rigorous testing and mechanical expertise, SKM Technologies has established a long-standing history of delivering robust solutions for industrial applications.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {legacyItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-surface-container-lowest p-lg border border-outline-variant rounded transition-micro hover:border-primary group flex flex-col gap-sm"
            >
              <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-micro">
                {item.icon}
              </span>
              <h3 className="font-sans text-title-lg text-primary font-semibold">
                {item.title}
              </h3>
              <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Manufacturing Excellence & Why Partner section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-xl">
        <div className="flex flex-col gap-md">
          <h2 className="font-sans text-headline-md text-primary font-semibold border-b border-outline-variant pb-sm">
            Manufacturing Excellence
          </h2>
          <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
            We control the entire production lifecycle, ensuring unparalleled quality. Our manufacturing processes prioritize technical precision, yielding products that meet exacting industrial standards.
          </p>
          <ul className="flex flex-col gap-sm font-sans text-body-md text-on-surface-variant select-none">
            <li className="flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              ISO Certified Production Lines
            </li>
            <li className="flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              Advanced Material Sourcing & Metal Alloys
            </li>
            <li className="flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              Strict 100% Quality Auditing Before Dispatch
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-md">
          <h2 className="font-sans text-headline-md text-primary font-semibold border-b border-outline-variant pb-sm">
            Operational Advantages
          </h2>
          <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
            Beyond high-grade hardware, we provide comprehensive technical support and professional installation services to ensure seamless integration into your infrastructure.
          </p>
          <ul className="flex flex-col gap-sm font-sans text-body-md text-on-surface-variant select-none">
            <li className="flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary text-xl">support_agent</span>
              24/7 Diagnostic Help Desk
            </li>
            <li className="flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary text-xl">engineering</span>
              Expert Field Deployment Teams
            </li>
            <li className="flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary text-xl">timer</span>
              Guaranteed SLA Turnaround for Maintenance
            </li>
          </ul>
        </div>
      </section>

      {/* Trailing Quote Section */}
      <section className="bg-surface-container-low border border-outline-variant rounded-lg p-lg md:p-xl flex flex-col gap-md mt-lg shadow-sm">
        {/* Top Content: Text */}
        <div className="w-full flex flex-col gap-xs text-center md:text-left">
          <h3 className="font-sans text-title-lg text-primary font-bold tracking-tight">Interested in auditing our certified facilities?</h3>
          <p className="font-sans text-body-md text-on-surface-variant max-w-[576px] mx-auto md:mx-0 leading-relaxed">
            We invite plant managers, corporate buyers, and structural planners to tour our manufacturing lines and view our testing methodologies.
          </p>
        </div>

        {/* Bottom CTA Block */}
        <div className="w-full flex justify-center md:justify-start pt-sm border-t border-outline-variant">
          <Link
            href="/contact"
            className="bg-primary text-on-primary font-sans text-label-md px-xl py-sm rounded hover:bg-primary-container transition-micro uppercase tracking-wider shadow-md select-none shrink-0 w-full md:w-auto text-center cursor-pointer font-semibold"
          >
            Book Facility Visit
          </Link>
        </div>
      </section>
    </div>
  );
}
