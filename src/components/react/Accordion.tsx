/**
 * Accordion Component (React Island!)
 * 
 * This is our FIRST INTERACTIVE COMPONENT using React.
 * It's an "island" of interactivity in a sea of static HTML.
 * 
 * Key concepts:
 * - Uses React hooks (useState)
 * - Ships JavaScript to the browser (only for this component)
 * - Will be hydrated with client:load directive
 * 
 * Props:
 * - title: The accordion header text
 * - children: The content to show/hide
 * - defaultOpen: Whether to start expanded (default: false)
 */

import { useState } from 'react';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export default function Accordion({ 
  title, 
  children, 
  defaultOpen = false 
}: AccordionProps) {
  // State to track if accordion is open or closed
  const [isOpen, setIsOpen] = useState(defaultOpen);

  // Toggle function
  const toggle = () => setIsOpen(!isOpen);

  return (
    <div className="border border-purple-200 rounded-lg mb-4 overflow-hidden">
      {/* Accordion Header - clickable */}
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between p-4 bg-purple-50 hover:bg-purple-100 transition-colors duration-200 text-left"
        aria-expanded={isOpen}
        aria-controls="accordion-content"
      >
        {/* Title */}
        <span className="font-semibold text-purple-800 text-lg">
          {title}
        </span>

        {/* Arrow icon - rotates when open */}
        <svg
          className={`w-5 h-5 text-purple-600 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>

      {/* Accordion Content - shows/hides with animation */}
      <div
        id="accordion-content"
        className={`transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}
      >
        <div className="p-4 bg-white">
          {children}
        </div>
      </div>
    </div>
  );
}