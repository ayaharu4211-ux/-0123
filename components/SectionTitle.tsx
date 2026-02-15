
import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="text-center mb-12">
      {subtitle && <p className="text-fuchsia-600 text-lg sm:text-xl font-light mb-2">{subtitle}</p>}
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 inline-block relative pb-4 tracking-wider">
        {title}
        <span className="block absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-fuchsia-500 rounded-full"></span>
      </h2>
    </div>
  );
};

export default SectionTitle;