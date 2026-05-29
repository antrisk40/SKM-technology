"use client";

import { useState, FormEvent, useEffect } from "react";

export default function Contact() {
  // Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "Technical Support",
    message: "",
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Operational Status State
  const [isSupportActive, setIsSupportActive] = useState(true);

  // Calculate live support status in India Standard Time (IST)
  useEffect(() => {
    const checkSupportStatus = () => {
      // Get current UTC time
      const now = new Date();
      // Convert to IST (UTC + 5:30)
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const istTime = new Date(utc + 3600000 * 5.5);

      const day = istTime.getDay(); // 0 = Sun, 1 = Mon, ... 6 = Sat
      const hour = istTime.getHours();
      const minute = istTime.getMinutes();
      const timeInMinutes = hour * 60 + minute;

      if (day >= 1 && day <= 5) {
        // Mon - Fri: 09:00 - 18:00 (540 mins to 1080 mins)
        setIsSupportActive(timeInMinutes >= 540 && timeInMinutes <= 1080);
      } else if (day === 6) {
        // Sat: 10:00 - 14:00 (600 mins to 840 mins)
        setIsSupportActive(timeInMinutes >= 600 && timeInMinutes <= 840);
      } else {
        // Sun: Closed
        setIsSupportActive(false);
      }
    };

    checkSupportStatus();
    const interval = setInterval(checkSupportStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (formErrors[id]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.firstName.trim()) errors.firstName = "First name is required";
    if (!formData.lastName.trim()) errors.lastName = "Last name is required";
    
    if (!formData.email.trim()) {
      errors.email = "Business email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^[+]?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      errors.phone = "Please enter a valid phone number";
    }

    if (!formData.message.trim()) errors.message = "Message detailing your specifications is required";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate database write
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "Technical Support",
      message: "",
    });

    // Fade out success toast after 5s
    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  return (
    <div className="flex-grow pt-[40px] pb-xxl px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto w-full flex flex-col gap-xl">
      {/* Hero Section */}
      <section className="w-full bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden relative shadow-sm">
        {/* Background Blueprint Graphics */}
        <div className="absolute inset-0 bg-cover bg-center opacity-[0.03] select-none pointer-events-none blueprint-bg"></div>
        <div className="relative z-10 p-xl md:p-xxl flex flex-col items-center text-center gap-xs">
          <span className="font-sans text-label-md text-primary font-semibold tracking-wider uppercase">
            Inquiries
          </span>
          <h1 className="font-sans text-display-lg text-primary tracking-tight font-bold">
            Get in Touch
          </h1>
          <p className="font-sans text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Our technical support and system engineering teams are ready to coordinate layout schematics. Reach out for custom consultation quotes, specifications, or service support.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter w-full items-start">
        {/* Contact Form */}
        <div className="md:col-span-7 bg-surface-container-lowest border border-outline-variant rounded p-lg md:p-xl flex flex-col gap-lg shadow-sm">
          <div className="flex flex-col gap-xs border-b border-outline-variant pb-sm">
            <h2 className="font-sans text-headline-md text-on-surface font-semibold">
              Send an Inquiry
            </h2>
            <p className="font-sans text-body-md text-on-surface-variant">
              Specify your project parameters below. Our engineering desk will respond shortly.
            </p>
          </div>
          
          <form onSubmit={handleFormSubmit} className="flex flex-col gap-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              <div className="flex flex-col gap-xs">
                <label className="font-sans text-label-md text-on-surface-variant font-semibold" htmlFor="firstName">
                  FIRST NAME
                </label>
                <input
                  type="text"
                  id="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Enter first name"
                  className={`border rounded p-sm bg-surface outline-none font-sans text-body-md transition-micro ${
                    formErrors.firstName
                      ? "border-error focus:ring-1 focus:ring-error"
                      : "border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary"
                  }`}
                />
                {formErrors.firstName && (
                  <span className="text-error font-sans text-[11px] font-medium">{formErrors.firstName}</span>
                )}
              </div>
              <div className="flex flex-col gap-xs">
                <label className="font-sans text-label-md text-on-surface-variant font-semibold" htmlFor="lastName">
                  LAST NAME
                </label>
                <input
                  type="text"
                  id="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter last name"
                  className={`border rounded p-sm bg-surface outline-none font-sans text-body-md transition-micro ${
                    formErrors.lastName
                      ? "border-error focus:ring-1 focus:ring-error"
                      : "border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary"
                  }`}
                />
                {formErrors.lastName && (
                  <span className="text-error font-sans text-[11px] font-medium">{formErrors.lastName}</span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-sans text-label-md text-on-surface-variant font-semibold" htmlFor="email">
                BUSINESS EMAIL
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter business email address"
                className={`border rounded p-sm bg-surface outline-none font-sans text-body-md transition-micro ${
                  formErrors.email
                    ? "border-error focus:ring-1 focus:ring-error"
                    : "border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary"
                }`}
              />
              {formErrors.email && (
                <span className="text-error font-sans text-[11px] font-medium">{formErrors.email}</span>
              )}
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-sans text-label-md text-on-surface-variant font-semibold" htmlFor="phone">
                PHONE NUMBER
              </label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter phone number"
                className={`border rounded p-sm bg-surface outline-none font-sans text-body-md transition-micro ${
                  formErrors.phone
                    ? "border-error focus:ring-1 focus:ring-error"
                    : "border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary"
                }`}
              />
              {formErrors.phone && (
                <span className="text-error font-sans text-[11px] font-medium">{formErrors.phone}</span>
              )}
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-sans text-label-md text-on-surface-variant font-semibold" htmlFor="subject">
                SUBJECT
              </label>
              <select
                id="subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="border border-outline-variant rounded p-sm bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-sans text-body-md text-on-surface select-none cursor-pointer"
              >
                <option value="Technical Support">Technical Support</option>
                <option value="Sales Inquiry">Sales Inquiry</option>
                <option value="General Information">General Information</option>
              </select>
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-sans text-label-md text-on-surface-variant font-semibold" htmlFor="message">
                MESSAGE & PROJECT PARAMETERS
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Detail your operational requirements or telemetry site configurations here..."
                rows={4}
                className={`border rounded p-sm bg-surface outline-none font-sans text-body-md resize-none transition-micro ${
                  formErrors.message
                    ? "border-error focus:ring-1 focus:ring-error"
                    : "border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary"
                }`}
              ></textarea>
              {formErrors.message && (
                <span className="text-error font-sans text-[11px] font-medium">{formErrors.message}</span>
              )}
            </div>

            <div className="mt-sm relative">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-primary text-on-primary px-xl py-sm rounded hover:bg-primary-container disabled:opacity-50 transition-micro font-sans text-label-md w-full sm:w-auto uppercase tracking-wider shadow-sm select-none cursor-pointer"
              >
                {isSubmitting ? "Submitting Inquiry..." : "Submit Request"}
              </button>

              {/* Toast success indicator */}
              {isSuccess && (
                <div className="sm:absolute sm:left-auto sm:right-0 sm:top-1/2 sm:-translate-y-1/2 mt-md sm:mt-0 bg-primary-container text-on-primary-container border border-outline px-md py-sm rounded-lg flex items-center gap-sm shadow animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <span className="material-symbols-outlined text-[20px] text-primary fill">verified_user</span>
                  <span className="font-sans text-body-md font-medium">Inquiry successfully dispatched!</span>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Contact Info & Map */}
        <div className="md:col-span-5 flex flex-col gap-gutter w-full">
          {/* Info Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-lg flex flex-col gap-md shadow-sm">
            <h3 className="font-sans text-title-lg text-on-surface font-semibold border-b border-outline-variant pb-sm">
              Headquarters
            </h3>
            
            <div className="flex items-start gap-sm">
              <span className="material-symbols-outlined text-primary mt-xs select-none">location_on</span>
              <div>
                <p className="font-sans text-body-md text-on-surface font-medium">SKM Technologies</p>
                <p className="font-sans text-body-md text-on-surface-variant">240/3 Govindpuri Kalkaji</p>
                <p className="font-sans text-body-md text-on-surface-variant">New Delhi, 110019, India</p>
              </div>
            </div>

            <div className="flex items-start gap-sm border-t border-surface-container pt-md">
              <span className="material-symbols-outlined text-primary mt-xs select-none">call</span>
              <div className="flex flex-col font-sans text-body-md text-on-surface">
                <a href="tel:+919667875484" className="hover:text-primary transition-micro font-medium flex items-center gap-xs py-[2px]">
                  +91 9667875484
                </a>
                <a href="tel:+919818564696" className="hover:text-primary transition-micro font-medium flex items-center gap-xs py-[2px]">
                  +91 9818564696
                </a>
              </div>
            </div>

            {/* Support Hours Card */}
            <div className="flex items-start gap-sm border-t border-outline-variant pt-md">
              <span className="material-symbols-outlined text-secondary mt-xs select-none">schedule</span>
              <div className="flex-grow">
                <p className="font-sans text-label-md text-on-surface-variant font-semibold tracking-wider mb-xs uppercase">
                  SUPPORT HOURS (IST)
                </p>
                <p className="font-sans text-body-md text-on-surface">Mon - Fri: 09:00 - 18:00</p>
                <p className="font-sans text-body-md text-on-surface">Sat: 10:00 - 14:00</p>
                
                {/* Dynamic Status Pill */}
                <div className="mt-md inline-flex items-center gap-xs bg-surface-container px-sm py-[2px] rounded border border-outline-variant font-sans text-label-md text-on-surface text-[10px] uppercase select-none">
                  Status: 
                  <span className={`font-semibold flex items-center gap-[4px] ${isSupportActive ? "text-primary" : "text-error"}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${isSupportActive ? "bg-primary animate-pulse" : "bg-error"}`}></span>
                    {isSupportActive ? "Operational" : "Closed"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Styled Tech Map Frame */}
          <div className="bg-surface-container-highest border border-outline-variant rounded h-64 w-full relative overflow-hidden flex flex-col items-center justify-center p-md shadow-sm blueprint-grid">
            <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none">
              <span className="material-symbols-outlined text-[150px] text-primary">map</span>
            </div>
            
            <div className="z-10 p-md bg-surface-container-lowest border border-outline-variant shadow-md flex flex-col gap-xs rounded text-center items-center max-w-[280px]">
              <span className="material-symbols-outlined text-primary text-[28px] fill">location_on</span>
              <span className="font-sans text-title-sm font-semibold text-primary tracking-tight">Kalkaji, New Delhi</span>
              <span className="font-sans text-[11px] text-on-surface-variant leading-relaxed">Govindpuri main intersection corridor, near Kalkaji metro.</span>
              <a
                href="https://maps.google.com/?q=240/3+Govindpuri+Kalkaji+New+Delhi"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-xs text-[10px] font-sans font-bold text-primary hover:text-primary-container uppercase tracking-wider flex items-center gap-xs group"
              >
                Launch Navigation <span className="material-symbols-outlined text-xs group-hover:translate-x-0.5 transition-micro">open_in_new</span>
              </a>
            </div>
            <span className="absolute bottom-xs right-xs font-sans text-label-md text-on-surface-variant bg-surface-container px-sm py-[2px] border border-outline-variant rounded text-[9px] uppercase tracking-wider select-none">
              Vector Map Frame
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
