
import React from 'react';

interface PageShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const PageShell: React.FC<PageShellProps> = ({ title, subtitle, children }) => {
  return (
    <div className="max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight">{title}</h1>
        <p className="mt-2 text-lg text-gray-600 max-w-3xl">{subtitle}</p>
      </header>
      <div>
        {children}
      </div>
    </div>
  );
};

export default PageShell;
