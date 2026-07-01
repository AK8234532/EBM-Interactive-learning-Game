import React from 'react';

interface SectionProps {
  title: string;
  unit: string;
  children: React.ReactNode;
  bg?: string;
  id?: string;
}

export default function Section({ title, unit, children, bg = "bg-white", id }: SectionProps) {
  return (
    <section id={id} className={`${bg} py-16 px-6 border-b border-gray-100 smooth-transition`}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-bold tracking-wider text-blue-600 uppercase bg-blue-50 px-2.5 py-1 rounded-md">
            {unit}
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a365d] tracking-tight mb-2">
          {title}
        </h2>
        <div className="w-16 h-1 bg-[#3B6991] mb-8 rounded-full shadow-sm"></div>
        {children}
      </div>
    </section>
  );
}
