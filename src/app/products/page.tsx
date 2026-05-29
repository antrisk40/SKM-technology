import Link from "next/link";
import productsData from "@/data/products.json";

export default function Products() {
  // Categorize products dynamically
  const waterProducts = productsData.filter(
    (p) => p.slug === "automatic-water-level-controller" || p.slug === "digital-level-indicator"
  );
  
  const securityProducts = productsData.filter(
    (p) => p.slug === "automatic-pump-controller" || p.slug === "water-alarm"
  );

  return (
    <div className="flex-grow pt-[40px] pb-xxl px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto w-full flex flex-col gap-xl">
      {/* Page Header */}
      <section className="max-w-3xl flex flex-col gap-xs">
        <span className="font-sans text-label-md text-primary font-semibold tracking-wider uppercase">
          Product Portfolio
        </span>
        <h1 className="font-sans text-display-lg text-primary tracking-tight font-bold">
          Industrial Product Portfolio
        </h1>
        <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
          Precision-engineered solutions for water management, pipeline pressure control, and automated alarms. Designed for absolute reliability in high-demand environments.
        </p>
      </section>

      {/* Category: Water Automation & Monitoring */}
      <section className="flex flex-col gap-lg scroll-mt-24" id="water-automation">
        <div className="flex items-center gap-sm border-b border-outline-variant pb-base">
          <span className="material-symbols-outlined text-primary text-[28px] fill">water_drop</span>
          <h2 className="font-sans text-headline-lg text-primary font-semibold">Water Automation & Monitoring</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {waterProducts.map((p) => {
            const isDetailedPage = p.slug === "automatic-water-level-controller";
            const targetHref = `/${p.slug}`;

            return (
              <article
                key={p.slug}
                className="bg-surface-container-lowest border border-outline-variant rounded flex flex-col group hover:border-primary transition-micro shadow-sm hover:shadow-md"
              >
                {/* Product Visual Container */}
                <div className="h-[240px] w-full relative overflow-hidden bg-surface-container-low border-b border-outline-variant flex items-center justify-center p-sm select-none">
                  {p.image ? (
                    <img
                      alt={p.title}
                      className="w-full h-full object-cover rounded-sm mix-blend-multiply opacity-90 group-hover:scale-[1.02] transition-transform duration-500"
                      src={p.image}
                    />
                  ) : (
                    <div className="w-full h-full relative blueprint-grid flex items-center justify-center">
                      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
                        <span className="material-symbols-outlined text-[140px] text-primary">analytics</span>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Product Info */}
                <div className="p-lg flex flex-col flex-grow justify-between gap-md">
                  <div className="flex flex-col gap-sm">
                    {/* Header: Title and Badge */}
                    <div className="flex justify-between items-start gap-xs">
                      <h3 className="font-sans text-title-lg text-on-surface font-semibold group-hover:text-primary transition-micro leading-snug">
                        {p.title}
                      </h3>
                      <span className="bg-surface-container text-on-surface-variant px-sm py-[2px] rounded font-sans text-label-md uppercase tracking-wider border border-outline-variant text-[10px] select-none shrink-0">
                        {p.slug === "automatic-water-level-controller" ? "Featured" : "Indicator"}
                      </span>
                    </div>

                    {/* Small Technical Specs Chips */}
                    <div className="flex flex-wrap gap-xs select-none mt-xs">
                      {p.specs.map((s, sidx) => (
                        <span
                          key={sidx}
                          className="bg-surface-container-low text-on-surface-variant px-sm py-[2px] rounded border border-outline-variant font-sans text-[10px] uppercase font-semibold flex items-center gap-xs"
                        >
                          <span className="material-symbols-outlined text-[12px] text-primary">{s.icon}</span>
                          {s.val}
                        </span>
                      ))}
                    </div>

                    {/* Refined Small Description */}
                    <p className="font-sans text-[13px] text-on-surface-variant leading-relaxed line-clamp-3 mt-xs">
                      {p.description}
                    </p>
                  </div>

                  {/* Redesigned Small View Button aligned to Right */}
                  <div className="flex justify-end border-t border-outline-variant pt-md mt-auto">
                    <Link
                      href={targetHref}
                      className="bg-primary text-on-primary hover:bg-primary-container px-md py-xs rounded font-sans text-[11px] uppercase tracking-wider font-semibold transition-micro select-none inline-flex items-center gap-xs cursor-pointer shadow-sm"
                    >
                      View Product
                      <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Category: Pipeline Automation & Alarms */}
      <section className="flex flex-col gap-lg scroll-mt-24" id="security-systems">
        <div className="flex items-center gap-sm border-b border-outline-variant pb-base">
          <span className="material-symbols-outlined text-primary text-[28px] fill">sensors</span>
          <h2 className="font-sans text-headline-lg text-primary font-semibold">Pipeline Automation & Alarms</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {securityProducts.map((p) => {
            const targetHref = `/${p.slug}`;

            return (
              <article
                key={p.slug}
                className="bg-surface-container-lowest border border-outline-variant rounded flex flex-col group hover:border-primary transition-micro shadow-sm hover:shadow-md"
              >
                {/* Product Visual Container */}
                <div className="h-[240px] w-full relative overflow-hidden bg-surface-container-low border-b border-outline-variant flex items-center justify-center p-sm select-none">
                  {p.image ? (
                    <img
                      alt={p.title}
                      className="w-full h-full object-cover rounded-sm mix-blend-multiply opacity-90 group-hover:scale-[1.02] transition-transform duration-500"
                      src={p.image}
                    />
                  ) : (
                    <div className="w-full h-full relative blueprint-grid flex items-center justify-center">
                      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
                        <span className="material-symbols-outlined text-[140px] text-primary">sensors</span>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Product Info */}
                <div className="p-lg flex flex-col flex-grow justify-between gap-md">
                  <div className="flex flex-col gap-sm">
                    {/* Header: Title and Badge */}
                    <div className="flex justify-between items-start gap-xs">
                      <h3 className="font-sans text-title-lg text-on-surface font-semibold group-hover:text-primary transition-micro leading-snug">
                        {p.title}
                      </h3>
                      <span className="bg-surface-container text-on-surface-variant px-sm py-[2px] rounded font-sans text-label-md uppercase tracking-wider border border-outline-variant text-[10px] select-none shrink-0">
                        {p.slug === "automatic-pump-controller" ? "Controller" : "Alarm System"}
                      </span>
                    </div>

                    {/* Small Technical Specs Chips */}
                    <div className="flex flex-wrap gap-xs select-none mt-xs">
                      {p.specs.map((s, sidx) => (
                        <span
                          key={sidx}
                          className="bg-surface-container-low text-on-surface-variant px-sm py-[2px] rounded border border-outline-variant font-sans text-[10px] uppercase font-semibold flex items-center gap-xs"
                        >
                          <span className="material-symbols-outlined text-[12px] text-primary">{s.icon}</span>
                          {s.val}
                        </span>
                      ))}
                    </div>

                    {/* Refined Small Description */}
                    <p className="font-sans text-[13px] text-on-surface-variant leading-relaxed line-clamp-3 mt-xs">
                      {p.description}
                    </p>
                  </div>

                  {/* Redesigned Small View Button aligned to Right */}
                  <div className="flex justify-end border-t border-outline-variant pt-md mt-auto">
                    <Link
                      href={targetHref}
                      className="bg-primary text-on-primary hover:bg-primary-container px-md py-xs rounded font-sans text-[11px] uppercase tracking-wider font-semibold transition-micro select-none inline-flex items-center gap-xs cursor-pointer shadow-sm"
                    >
                      View Product
                      <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quote Banner */}
      <section className="bg-surface-container p-lg md:p-xl border border-outline-variant rounded-lg flex flex-col md:flex-row items-center justify-between gap-md mt-lg">
        <div className="flex flex-col gap-xs text-center md:text-left">
          <h3 className="font-sans text-title-lg text-primary font-semibold">Ready to Integrate or Customize?</h3>
          <p className="font-sans text-body-md text-on-surface-variant">
            Our engineering team can formulate custom schematics tailored to your specific facility layouts.
          </p>
        </div>
        <Link
          href="/contact"
          className="bg-primary text-on-primary font-sans text-label-md px-xl py-sm rounded hover:bg-primary-container transition-micro uppercase tracking-wider shadow-sm select-none shrink-0 whitespace-nowrap w-full md:w-auto text-center cursor-pointer"
        >
          Request Custom Spec Sheet
        </Link>
      </section>
    </div>
  );
}
