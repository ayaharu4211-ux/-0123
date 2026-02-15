
import React from 'react';

interface SocialButtonProps {
  href: string;
  label: string; // Accessible label for the button
  text: string; // Text to display in the button
}

const SocialButton: React.FC<SocialButtonProps> = ({ href, label, text }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center justify-center py-3 px-6 sm:py-4 sm:px-8 rounded-full bg-fuchsia-500 hover:bg-fuchsia-400 transition-colors duration-300 transform hover:scale-105 shadow-md text-lg font-semibold"
    >
      <span className="text-white">{text}</span>
    </a>
  );
};

export default SocialButton;