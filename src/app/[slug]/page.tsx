import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import productsData from "@/data/products.json";

type Props = {
  params: Promise<{ slug: string }>;
};

// Generate static params for Next.js pre-rendering
export async function generateStaticParams() {
  return productsData.map((p) => ({
    slug: p.slug,
  }));
}

// Dynamic SEO Metadata Generation
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = productsData.find((p) => p.slug === slug);
  if (!product) return {};

  return {
    title: product.seoMetaTitle,
    description: product.seoMetaDescription,
    keywords: product.seoKeywords,
    openGraph: {
      title: product.openGraphTitle,
      description: product.openGraphDescription,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = productsData.find((p) => p.slug === slug);
  
  if (!product) {
    notFound();
  }

  return (
    <div className="flex-grow py-xl px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto w-full flex flex-col gap-xxl">
      {/* Breadcrumbs */}
      <nav className="font-sans text-body-md text-outline flex items-center gap-xs select-none">
        <Link href="/" className="hover:text-primary transition-micro">Home</Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <Link href="/products" className="hover:text-primary transition-micro">Products</Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <span className="text-on-surface-variant font-medium">{product.title}</span>
      </nav>

      {/* Hero Product Detail Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
        {/* Left Column: Product Image & Specs */}
        <div className="lg:col-span-5 flex flex-col gap-lg w-full">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md flex items-center justify-center shadow-sm select-none relative group overflow-hidden">
            <div className="absolute inset-0 blueprint-bg opacity-30 pointer-events-none"></div>
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-auto object-cover rounded max-w-[480px] shadow-sm relative z-10 transition-micro group-hover:scale-[1.01]"
            />
          </div>

          {/* Technical Specs table */}
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-lg flex flex-col gap-sm shadow-sm">
            <h3 className="font-sans text-title-lg text-primary font-semibold border-b border-outline-variant pb-xs border-dashed">
              Technical Specifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-sm">
              {product.specs?.map((s, idx) => (
                <div key={idx} className="flex gap-sm items-start">
                  <span className="material-symbols-outlined text-primary text-[20px] select-none">{s.icon}</span>
                  <div>
                    <p className="font-sans text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">{s.label}</p>
                    <p className="font-sans text-body-md text-on-surface font-semibold">{s.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Descriptions & CTAs */}
        <div className="lg:col-span-7 flex flex-col gap-lg w-full">
          <div className="flex flex-col gap-md">
            <div className="inline-flex items-center gap-xs bg-surface-container-high px-sm py-xs rounded w-max border border-outline-variant select-none">
              <span className="material-symbols-outlined text-primary text-sm fill">verified_user</span>
              <span className="font-sans text-label-md text-primary font-semibold tracking-wider uppercase">
                {slug === "automatic-water-level-controller" ? "Featured System" : "Smart Hardware"}
              </span>
            </div>
            {/* H1 Heading optimized for SEO */}
            <h1 className="font-sans text-display-lg text-primary tracking-tight font-bold leading-tight">
              {product.h1Heading}
            </h1>
            <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed font-medium">
              Precision B2B instrumentation engineered for robust automation and zero operational wastage.
            </p>
          </div>

          {/* Product Description */}
          <div className="font-sans text-body-md text-on-surface-variant leading-relaxed flex flex-col gap-md">
            {product.description.split("\n\n").map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-md mt-sm border-t border-outline-variant pt-lg select-none">
            <Link
              href={`/contact?product=${product.slug}`}
              className="bg-primary text-on-primary font-sans text-label-md px-xl py-sm rounded hover:bg-primary-container transition-micro uppercase tracking-wider shadow-md text-center flex items-center gap-xs cursor-pointer"
            >
              Request Price Quote
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
            <a
              href="tel:+919667875484"
              className="bg-transparent text-primary border border-primary font-sans text-label-md px-xl py-sm rounded hover:bg-primary-fixed hover:border-primary-container transition-micro uppercase tracking-wider text-center"
            >
              Speak to Engineer
            </a>
          </div>
        </div>
      </section>

      {/* Rich Informational Sections (H2 Tags) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl border-t border-outline-variant pt-xxl">
        {/* Left Columns: Features, How it Works, Benefits */}
        <div className="lg:col-span-8 flex flex-col gap-xxl">
          {/* H2 Section: Features */}
          <section className="flex flex-col gap-lg">
            <div className="border-b border-outline-variant pb-xs flex items-center gap-sm select-none">
              <span className="material-symbols-outlined text-primary text-[24px] fill">verified</span>
              <h2 className="font-sans text-headline-lg text-primary font-semibold">
                {product.featuresTitle}
              </h2>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
              {product.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-sm bg-surface-container p-sm border border-outline-variant rounded transition-micro hover:border-primary select-none"
                >
                  <span className="material-symbols-outlined text-primary text-[20px] font-bold">check</span>
                  <span className="font-sans text-body-md text-on-surface font-medium leading-relaxed">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* H2 Section: How It Works */}
          <section className="flex flex-col gap-lg">
            <div className="border-b border-outline-variant pb-xs flex items-center gap-sm select-none">
              <span className="material-symbols-outlined text-primary text-[24px]">settings_accessibility</span>
              <h2 className="font-sans text-headline-lg text-primary font-semibold">
                {product.howItWorksTitle}
              </h2>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg flex flex-col gap-md shadow-sm relative overflow-hidden">
              <div className="absolute inset-0 blueprint-bg opacity-20 pointer-events-none"></div>
              <ol className="flex flex-col gap-lg relative z-10">
                {product.howItWorks?.map((step, idx) => (
                  <li key={idx} className="flex gap-md items-start">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-sans text-body-md font-bold select-none shadow-sm">
                      {idx + 1}
                    </span>
                    <div className="flex-grow pt-xs">
                      <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                        {step}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* H2 Section: Benefits */}
          <section className="flex flex-col gap-lg">
            <div className="border-b border-outline-variant pb-xs flex items-center gap-sm select-none">
              <span className="material-symbols-outlined text-primary text-[24px]">workspace_premium</span>
              <h2 className="font-sans text-headline-lg text-primary font-semibold">
                {product.benefitsTitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              {product.benefits?.map((benefit, idx) => {
                const [title, desc] = benefit.split(": ");
                return (
                  <div
                    key={idx}
                    className="bg-surface-container-low border border-outline-variant rounded-lg p-lg flex flex-col gap-sm hover:border-primary transition-micro"
                  >
                    <div className="flex items-center gap-xs text-primary font-semibold select-none">
                      <span className="material-symbols-outlined text-[20px] fill">star</span>
                      <h4 className="font-sans text-title-sm">{title}</h4>
                    </div>
                    <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                      {desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Columns: Applications & Why Choose SKM */}
        <div className="lg:col-span-4 flex flex-col gap-xxl">
          {/* H2 Section: Applications */}
          <section className="flex flex-col gap-lg">
            <div className="border-b border-outline-variant pb-xs flex items-center gap-sm select-none">
              <span className="material-symbols-outlined text-primary text-[24px]">corporate_fare</span>
              <h2 className="font-sans text-headline-lg text-primary font-semibold">
                {product.applicationsTitle}
              </h2>
            </div>
            <ul className="flex flex-col gap-sm">
              {product.applications?.map((app, idx) => {
                const [title, desc] = app.split(": ");
                return (
                  <li
                    key={idx}
                    className="bg-surface-container-lowest p-md border border-outline-variant rounded flex gap-sm items-start hover:border-primary transition-micro"
                  >
                    <span className="material-symbols-outlined text-primary text-[20px] mt-xs select-none">domain</span>
                    <div>
                      <h4 className="font-sans text-body-md font-bold text-on-surface">{title}</h4>
                      <p className="font-sans text-[12px] text-on-surface-variant leading-relaxed">{desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* H2 Section: Why Choose SKM */}
          <section className="flex flex-col gap-lg">
            <div className="border-b border-outline-variant pb-xs flex items-center gap-sm select-none">
              <span className="material-symbols-outlined text-primary text-[24px]">thumb_up</span>
              <h2 className="font-sans text-headline-lg text-primary font-semibold">
                {product.whyChooseTitle}
              </h2>
            </div>
            <div className="flex flex-col gap-sm">
              {product.whyChoose?.map((item, idx) => {
                const [title, desc] = item.split(": ");
                return (
                  <div
                    key={idx}
                    className="bg-surface-container-low p-md border border-outline-variant rounded-lg flex flex-col gap-xs transition-micro hover:border-primary"
                  >
                    <h4 className="font-sans text-body-md font-bold text-primary flex items-center gap-xs select-none">
                      <span className="material-symbols-outlined text-[18px]">verified_user</span>
                      {title}
                    </h4>
                    <p className="font-sans text-[12px] text-on-surface-variant leading-relaxed">
                      {desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Dynamic Action Audit block */}
      <section className="bg-surface-container-low border border-outline-variant rounded-lg p-lg md:p-xl flex flex-col gap-md shadow-sm">
        {/* Top Content: Text on Left, SVG Diagram on Right */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-xl w-full">
          {/* Left Side: Text */}
          <div className="w-full md:flex-1 md:min-w-0 flex flex-col gap-xs text-center md:text-left">
            <h3 className="font-sans text-title-lg text-primary font-bold tracking-tight">Coordinate Custom Layout Schematics</h3>
            <p className="font-sans text-body-md text-on-surface-variant max-w-[576px] mx-auto md:mx-0 leading-relaxed">
              Need certified CAD wiring blueprints or custom relay calibrations? Get in touch with our design engineers.
            </p>
          </div>

          {/* Right Side: Clean Brand-Themed SVG Technical Diagram */}
          <div className="hidden md:flex items-center justify-center shrink-0 w-[240px] h-[120px] relative border border-outline-variant rounded bg-surface-container-lowest overflow-hidden select-none group hover:border-primary transition-micro shadow-inner">
            <svg className="w-[200px] h-[90px] opacity-85 transition-micro group-hover:scale-102" viewBox="0 0 200 100">
              {/* Circuit traces */}
              <path d="M 10 50 L 50 50 L 70 20 L 130 20 L 150 80 L 190 80" fill="none" stroke="#405f91" strokeWidth="1.5" strokeDasharray="3,3" />
              <path d="M 50 50 L 70 80 L 130 80 L 150 50" fill="none" stroke="#002869" strokeWidth="1.5" />
              {/* Nodes */}
              <circle cx="50" cy="50" r="3.5" fill="#ffffff" stroke="#405f91" strokeWidth="2" />
              <circle cx="70" cy="20" r="3.5" fill="#ffffff" stroke="#405f91" strokeWidth="2" />
              <circle cx="130" cy="20" r="3.5" fill="#ffffff" stroke="#405f91" strokeWidth="2" />
              <circle cx="150" cy="80" r="3.5" fill="#ffffff" stroke="#405f91" strokeWidth="2" />
              <circle cx="70" cy="80" r="3.5" fill="#ffffff" stroke="#002869" strokeWidth="2" />
              <circle cx="130" cy="80" r="3.5" fill="#ffffff" stroke="#002869" strokeWidth="2" />
              <circle cx="150" cy="50" r="3.5" fill="#ffffff" stroke="#002869" strokeWidth="2" />
              {/* Dynamic text readings */}
              <text x="12" y="44" fill="#405f91" fontSize="8" fontFamily="monospace">TX-01</text>
              <text x="160" y="74" fill="#002869" fontSize="8" fontFamily="monospace">RX-99</text>
              <text x="88" y="48" fill="#191c1e" fontSize="7" opacity="0.5" fontFamily="monospace">ACTIVE</text>
            </svg>
            <div className="absolute top-1 right-2 text-[7px] font-mono text-on-surface-variant/40">SYS.CAL_VER=1.0.4</div>
          </div>
        </div>

        {/* Bottom CTA Block */}
        <div className="w-full flex justify-center md:justify-start pt-sm border-t border-outline-variant">
          <Link
            href={`/contact?product=${product.slug}`}
            className="bg-primary text-on-primary hover:bg-primary-container font-sans text-label-md px-xl py-sm rounded transition-micro uppercase tracking-wider shadow-md text-center shrink-0 w-full md:w-auto font-bold cursor-pointer"
          >
            Request Custom Layout Proposal
          </Link>
        </div>
      </section>
    </div>
  );
}
