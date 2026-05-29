"use client";

import { useState } from "react";

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export default function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-outline-variant rounded bg-surface-container-lowest overflow-hidden transition-micro hover:border-primary">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left py-md px-lg flex justify-between items-center focus:outline-none focus:bg-surface-container-low transition-micro select-none cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="font-sans text-title-lg font-medium text-on-surface leading-snug">
          {title}
        </span>
        <span
          className={`material-symbols-outlined text-outline-variant transition-transform duration-300 ${
            isOpen ? "rotate-180 text-primary" : ""
          }`}
        >
          expand_more
        </span>
      </button>
      
      {/* Animated Collapsible Container */}
      <div
        className={`transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <div className="px-lg pb-md border-t border-surface-container pt-md font-sans text-body-md text-on-surface-variant leading-relaxed bg-surface-container-lowest">
          {children}
        </div>
      </div>
    </div>
  );
}
