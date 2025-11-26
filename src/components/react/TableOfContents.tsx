/**
 * TableOfContents Component (React Island) 🏝️
 * 
 * An interactive, sticky table of contents with smooth scrolling.
 * This enhances navigation through the long page.
 * 
 * Features:
 * - Sticky positioning (follows as you scroll)
 * - Smooth scroll to sections
 * - Active section highlighting
 */

import { useState, useEffect } from 'react';

interface TOCItem {
  id: string;
  label: string;
  category?: string;
}

interface TableOfContentsProps {
  items: TOCItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');
  const [isOpen, setIsOpen] = useState(false);

  // Smooth scroll to section
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsOpen(false); // Close mobile menu after click
    }
  };

  // Track which section is in view (optional enhancement)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    // Observe all sections
    items.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed bottom-4 right-4 z-50 bg-purple-600 text-white p-4 rounded-full shadow-lg hover:bg-purple-700 transition-colors"
        aria-label="Toggle table of contents"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Table of Contents */}
      <div
        className={`
          fixed top-20 right-4 z-40 bg-white rounded-xl shadow-xl p-6 w-64
          transition-all duration-300
          ${isOpen ? 'translate-x-0' : 'translate-x-[120%]'}
          lg:translate-x-0
        `}
      >
        <h3 className="text-lg font-bold text-purple-700 mb-4">Quick Navigation</h3>
        
        <nav className="space-y-2 max-h-[70vh] overflow-y-auto">
          {items.map(({ id, label, category }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`
                block w-full text-left px-3 py-2 rounded-lg transition-colors text-sm
                ${activeId === id 
                  ? 'bg-purple-100 text-purple-700 font-semibold' 
                  : 'text-gray-600 hover:bg-gray-100'
                }
              `}
            >
              {category && <span className="text-xs text-purple-500 mr-1">{category}</span>}
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}